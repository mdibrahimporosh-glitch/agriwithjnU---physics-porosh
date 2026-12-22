import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ChevronsDownUp,
  ChevronsUpDown,
  ClipboardCheck,
  Download,
  Moon,
  RotateCcw,
  Search,
  Shuffle,
  Sun,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { MistakeNotebookModal } from './components/MistakeNotebookModal';
import { MockTestModal } from './components/MockTestModal';
import { PracticeModal } from './components/PracticeModal';
import { TypeCard } from './components/TypeCard';
import {
  ALL_TYPES,
  CHAPTERS,
  EXAM_FOCUS_LABELS,
  getTypeById,
  getTypeDisplayNumber,
  TIER_LABELS,
  toBnDigits,
  TYPES_BY_CHAPTER,
} from './data/index';
import type {
  ChapterId,
  ExamFocus,
  MasteryMap,
  MistakeRecord,
  MockEvaluation,
  MockQuestionItem,
  PhysicsTypeItem,
  PriorityTier,
} from './types/physics';
import {
  advanceQueue,
  createMasteryQueue,
  getCurrentQueueQuestion,
  recordQueueAnswer,
  undoQueueAnswer,
  type MasteryQueueState,
} from './utils/masteryQueue';
import {
  getTotalUniqueQuestionCount,
  getUniqueDeckLength,
} from './utils/quizEngine';
import { soundEngine } from './utils/sound';
import {
  addMasteredSignature,
  getTypeCompletionStats,
  loadMastery,
  loadMistakes,
  loadSoundPref,
  loadThemePref,
  parseProgressBackup,
  removeMistakeBySignature,
  resetTypeMasterySignatures,
  rollbackMasteryAnswer,
  saveMastery,
  saveMistakes,
  saveSoundPref,
  saveThemePref,
  serializeProgressBackup,
  upsertMistake,
} from './utils/storage';

type TierFilter = 'all' | PriorityTier;
type ExamFocusFilter = 'all' | ExamFocus;

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('magnetism');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [examFocusFilter, setExamFocusFilter] = useState<ExamFocusFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchAllChapters, setSearchAllChapters] = useState<boolean>(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadThemePref());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const pref = loadSoundPref();
    soundEngine.setEnabled(pref);
    return pref;
  });

  const [mastery, setMastery] = useState<MasteryMap>(() => loadMastery());
  const [mistakes, setMistakes] = useState<MistakeRecord[]>(() => loadMistakes());
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [backupNotice, setBackupNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const restoreInputRef = useRef<HTMLInputElement | null>(null);

  // Modals state
  const [activePracticeItem, setActivePracticeItem] = useState<PhysicsTypeItem | null>(null);
  const [masteryQueue, setMasteryQueue] = useState<MasteryQueueState | null>(null);
  const [showMistakeModal, setShowMistakeModal] = useState<boolean>(false);
  const [showMockModal, setShowMockModal] = useState<boolean>(false);
  const lastAnswerSnapshotRef = useRef<{
    typeId: number;
    signature: string;
    wasCorrect: boolean;
    wasAlreadyMastered: boolean;
    previousMistakeRecord: MistakeRecord | null;
    addedToWrongQueue: boolean;
    elapsedSeconds: number;
  } | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePref(theme);
  }, [theme]);

  const toggleTheme = () => {
    soundEngine.playClick();
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      saveSoundPref(next);
      if (next) soundEngine.playClick();
      return next;
    });
  };

  const toggleExpand = useCallback((id: number) => {
    soundEngine.playClick();
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const currentChapterMeta = useMemo(
    () => CHAPTERS.find((ch) => ch.id === activeChapter) ?? CHAPTERS[0],
    [activeChapter]
  );

  // Filter types by chapter (or all chapters when cross-chapter search is enabled), examFocus, tier, and search query
  const filteredTypes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const pool =
      q.length > 0 && searchAllChapters
        ? ALL_TYPES
        : TYPES_BY_CHAPTER[activeChapter];

    return pool.filter((item) => {
      if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
      if (examFocusFilter !== 'all' && item.examFocus !== examFocusFilter) return false;
      if (!q) return true;
      const displayNum = getTypeDisplayNumber(item.id);
      const haystack = [
        `টাইপ #${displayNum}`,
        `টাইপ #${toBnDigits(displayNum)}`,
        `টাইপ #${item.id}`,
        `টাইপ #${toBnDigits(item.id)}`,
        item.title,
        EXAM_FOCUS_LABELS[item.examFocus],
        item.speedShortcut,
        ...item.examTags,
        ...item.formulas.map((f) => `${f.label} ${f.latex} ${f.note ?? ''}`),
        ...item.whenAndUnits,
        item.jnuTrap,
        item.writtenTip ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeChapter, tierFilter, examFocusFilter, searchQuery, searchAllChapters]);

  // Count cross-chapter matches when current chapter search returns 0
  const crossChapterMatchCount = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || searchAllChapters) return 0;
    return ALL_TYPES.filter((item) => {
      if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
      if (examFocusFilter !== 'all' && item.examFocus !== examFocusFilter) return false;
      const displayNum = getTypeDisplayNumber(item.id);
      const haystack = [
        `টাইপ #${displayNum}`,
        `টাইপ #${toBnDigits(displayNum)}`,
        `টাইপ #${item.id}`,
        `টাইপ #${toBnDigits(item.id)}`,
        item.title,
        item.speedShortcut,
        ...item.examTags,
        ...item.formulas.map((f) => `${f.label} ${f.note ?? ''}`),
        ...item.whenAndUnits,
        item.jnuTrap,
        item.writtenTip ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }).length;
  }, [searchQuery, searchAllChapters, tierFilter, examFocusFilter]);

  // Static unique deck lengths per type (cached O(1))
  const totalUniqueAll = useMemo(
    () => getTotalUniqueQuestionCount(ALL_TYPES.map((t) => t.id)),
    []
  );

  // Aggregate unique mastery stats across all master types
  const totalStats = useMemo(() => {
    let correct = 0;
    let total = 0;
    let masteredQs = 0;
    let completedTypes = 0;
    for (const item of ALL_TYPES) {
      const m = mastery[item.id];
      const uniqueLen = getUniqueDeckLength(item.id);
      const comp = getTypeCompletionStats(m, uniqueLen);
      masteredQs += comp.masteredCount;
      if (comp.isComplete) completedTypes++;
      if (m && m.total > 0) {
        correct += m.correct;
        total += m.total;
      }
    }
    return { correct, total, masteredQs, totalUniqueAll, completedTypes };
  }, [mastery, totalUniqueAll]);

  // Unique completion metrics per chapter (used on chapter tabs & context strip)
  const chapterCompletionMap = useMemo(() => {
    const out = {} as Record<
      ChapterId,
      { masteredQs: number; totalUniqueQs: number; completedTypes: number; typeCount: number; percent: number }
    >;
    for (const ch of CHAPTERS) {
      const list = TYPES_BY_CHAPTER[ch.id];
      let masteredQs = 0;
      let totalUniqueQs = 0;
      let completedTypes = 0;
      for (const item of list) {
        const uniqueLen = getUniqueDeckLength(item.id);
        const comp = getTypeCompletionStats(mastery[item.id], uniqueLen);
        masteredQs += comp.masteredCount;
        totalUniqueQs += uniqueLen;
        if (comp.isComplete) completedTypes++;
      }
      const percent = totalUniqueQs > 0 ? Math.round((masteredQs / totalUniqueQs) * 100) : 0;
      out[ch.id] = {
        masteredQs,
        totalUniqueQs,
        completedTypes,
        typeCount: list.length,
        percent,
      };
    }
    return out;
  }, [mastery]);

  const chapterStats = useMemo(() => {
    const list = TYPES_BY_CHAPTER[activeChapter];
    let correct = 0;
    let total = 0;
    for (const item of list) {
      const m = mastery[item.id];
      if (m) {
        correct += m.correct;
        total += m.total;
      }
    }
    return { correct, total, ...chapterCompletionMap[activeChapter] };
  }, [activeChapter, mastery, chapterCompletionMap]);

  const allVisibleExpanded =
    filteredTypes.length > 0 && filteredTypes.every((t) => Boolean(expandedIds[t.id]));

  const toggleExpandAllVisible = () => {
    soundEngine.playClick();
    setExpandedIds((prev) => {
      const next = { ...prev };
      const target = !allVisibleExpanded;
      for (const item of filteredTypes) {
        next[item.id] = target;
      }
      return next;
    });
  };

  const handleStartPractice = useCallback(
    (item: PhysicsTypeItem) => {
      soundEngine.playClick();
      lastAnswerSnapshotRef.current = null;
      const masteredSigs = mastery[item.id]?.masteredSignatures ?? [];
      const queue = createMasteryQueue(item.id, masteredSigs);
      setActivePracticeItem(item);
      setMasteryQueue(queue);
    },
    [mastery]
  );

  const handleRandomChapterPractice = () => {
    const pool = filteredTypes.length > 0 ? filteredTypes : TYPES_BY_CHAPTER[activeChapter];
    const unmasteredPool = pool.filter(
      (t) => !getTypeCompletionStats(mastery[t.id], getUniqueDeckLength(t.id)).isComplete
    );
    const targetPool = unmasteredPool.length > 0 ? unmasteredPool : pool;
    const picked = targetPool[Math.floor(Math.random() * targetPool.length)];
    if (picked) {
      handleStartPractice(picked);
    }
  };

  const handleAnswer = useCallback(
    (isCorrect: boolean, selectedIndex: number, elapsedSeconds: number) => {
      if (!activePracticeItem || !masteryQueue) return;
      const currentQ = getCurrentQueueQuestion(masteryQueue);
      if (!currentQ) return;
      const typeId = activePracticeItem.id;

      // Snapshot pre-answer state so Undo Misclick can roll back cleanly
      const wasAlreadyMastered = Boolean(
        mastery[typeId]?.masteredSignatures?.includes(currentQ.signature)
      );
      const previousMistakeRecord =
        mistakes.find((m) => m.signature === currentQ.signature) ?? null;
      const alreadyInWrongQueue = masteryQueue.wrongQueue.some(
        (q) => q.signature === currentQ.signature
      );
      lastAnswerSnapshotRef.current = {
        typeId,
        signature: currentQ.signature,
        wasCorrect: isCorrect,
        wasAlreadyMastered,
        previousMistakeRecord,
        addedToWrongQueue: !isCorrect && !alreadyInWrongQueue,
        elapsedSeconds,
      };

      setMasteryQueue((prev) =>
        prev ? recordQueueAnswer(prev, isCorrect, elapsedSeconds) : prev
      );

      setMastery((prev) => {
        const updated: MasteryMap = {
          ...prev,
          [typeId]: addMasteredSignature(prev[typeId], currentQ.signature, isCorrect),
        };
        saveMastery(updated);
        return updated;
      });

      // ভুলের খাতায় স্বয়ংক্রিয়ভাবে সংরক্ষণ বা সঠিক হলে ক্লিয়ার
      setMistakes((prev) => {
        const next = isCorrect
          ? removeMistakeBySignature(prev, currentQ.signature)
          : upsertMistake(prev, {
              signature: currentQ.signature,
              typeId,
              question: currentQ,
              selectedIndex,
              recordedAt: Date.now(),
            });
        saveMistakes(next);
        return next;
      });
    },
    [activePracticeItem, masteryQueue, mastery, mistakes]
  );

  const handleUndoAnswer = useCallback(() => {
    const snap = lastAnswerSnapshotRef.current;
    if (!snap) return;
    lastAnswerSnapshotRef.current = null;

    setMasteryQueue((prev) =>
      prev
        ? undoQueueAnswer(prev, {
            signature: snap.signature,
            wasCorrect: snap.wasCorrect,
            addedToWrongQueue: snap.addedToWrongQueue,
            elapsedSeconds: snap.elapsedSeconds,
          })
        : prev
    );

    setMastery((prev) => {
      const updated: MasteryMap = {
        ...prev,
        [snap.typeId]: rollbackMasteryAnswer(
          prev[snap.typeId],
          snap.signature,
          snap.wasCorrect,
          snap.wasAlreadyMastered
        ),
      };
      saveMastery(updated);
      return updated;
    });

    setMistakes((prev) => {
      const next = snap.previousMistakeRecord
        ? upsertMistake(prev, snap.previousMistakeRecord)
        : removeMistakeBySignature(prev, snap.signature);
      saveMistakes(next);
      return next;
    });
  }, []);

  const handleNextQuestion = useCallback(() => {
    lastAnswerSnapshotRef.current = null;
    setMasteryQueue((prev) => {
      if (!prev) return prev;
      const next = advanceQueue(prev);
      if (prev.phase !== 'complete' && next.phase === 'complete') {
        soundEngine.playCorrect();
      }
      return next;
    });
  }, []);

  const nextUnmasteredInChapter = useMemo(() => {
    if (!activePracticeItem) return null;
    const list = TYPES_BY_CHAPTER[activePracticeItem.chapterId];
    const currentIdx = list.findIndex((t) => t.id === activePracticeItem.id);
    for (let offset = 1; offset < list.length; offset++) {
      const candidate = list[(currentIdx + offset) % list.length];
      if (!getTypeCompletionStats(mastery[candidate.id], getUniqueDeckLength(candidate.id)).isComplete) {
        return candidate;
      }
    }
    return null;
  }, [activePracticeItem, mastery]);

  const chapterAllComplete = useMemo(() => {
    if (!activePracticeItem) return false;
    return TYPES_BY_CHAPTER[activePracticeItem.chapterId].every(
      (t) => getTypeCompletionStats(mastery[t.id], getUniqueDeckLength(t.id)).isComplete
    );
  }, [activePracticeItem, mastery]);

  const handleGoToNextType = useCallback(() => {
    lastAnswerSnapshotRef.current = null;
    if (!nextUnmasteredInChapter) {
      setActivePracticeItem(null);
      setMasteryQueue(null);
      return;
    }
    const masteredSigs = mastery[nextUnmasteredInChapter.id]?.masteredSignatures ?? [];
    setActivePracticeItem(nextUnmasteredInChapter);
    setMasteryQueue(createMasteryQueue(nextUnmasteredInChapter.id, masteredSigs));
  }, [nextUnmasteredInChapter, mastery]);

  const handleRestartType = useCallback(() => {
    if (!activePracticeItem) return;
    lastAnswerSnapshotRef.current = null;
    const typeId = activePracticeItem.id;
    setMastery((prev) => {
      const updated = resetTypeMasterySignatures(prev, typeId);
      saveMastery(updated);
      return updated;
    });
    setMasteryQueue(createMasteryQueue(typeId, []));
  }, [activePracticeItem]);

  const handleResolveMistake = useCallback((signature: string, typeId: number) => {
    setMistakes((prev) => {
      const next = removeMistakeBySignature(prev, signature);
      saveMistakes(next);
      return next;
    });
    setMastery((prev) => {
      const updated: MasteryMap = {
        ...prev,
        [typeId]: addMasteredSignature(prev[typeId], signature, true),
      };
      saveMastery(updated);
      return updated;
    });
  }, []);

  const handleRemoveMistake = useCallback((signature: string) => {
    setMistakes((prev) => {
      const next = removeMistakeBySignature(prev, signature);
      saveMistakes(next);
      return next;
    });
  }, []);

  const handleClearAllMistakes = useCallback(() => {
    setMistakes([]);
    saveMistakes([]);
  }, []);

  const handleCompleteMock = useCallback(
    (
      questions: MockQuestionItem[],
      answers: Record<number, number>,
      _evaluation: MockEvaluation
    ) => {
      // মক টেস্টে ভুল হওয়া প্রশ্নগুলো ভুলের খাতায় যুক্ত করি এবং মাস্টারি আপডেট করি
      setMastery((prev) => {
        const updated: MasteryMap = { ...prev };
        for (const item of questions) {
          const sel = answers[item.index];
          if (sel === undefined) continue;
          const isRight = sel === item.question.correctIndex;
          updated[item.typeId] = addMasteredSignature(
            updated[item.typeId],
            item.question.signature,
            isRight
          );
        }
        saveMastery(updated);
        return updated;
      });

      setMistakes((prev) => {
        let next = prev;
        const now = Date.now();
        for (const item of questions) {
          const sel = answers[item.index];
          if (sel === undefined) continue;
          if (sel !== item.question.correctIndex) {
            next = upsertMistake(next, {
              signature: item.question.signature,
              typeId: item.typeId,
              question: item.question,
              selectedIndex: sel,
              recordedAt: now,
            });
          }
        }
        saveMistakes(next);
        return next;
      });
    },
    []
  );

  const handleJumpToType = useCallback((typeId: number) => {
    const target = getTypeById(typeId);
    if (!target) return;
    soundEngine.playClick();
    setShowMockModal(false);
    setShowMistakeModal(false);
    setActiveChapter(target.chapterId);
    setTierFilter('all');
    setExamFocusFilter('all');
    setSearchQuery('');
    setSearchAllChapters(false);
    setExpandedIds((prev) => ({ ...prev, [typeId]: true }));

    window.setTimeout(() => {
      const tabEl = document.querySelector(`[data-chapter-tab="${target.chapterId}"]`);
      if (tabEl) {
        tabEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
      const el = document.querySelector(`[data-testid="type-card-${typeId}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  }, []);

  const handleResetProgress = () => {
    soundEngine.playClick();
    setMastery({});
    saveMastery({});
    setConfirmReset(false);
  };

  const showBackupFeedback = useCallback((kind: 'success' | 'error', text: string) => {
    setBackupNotice({ kind, text });
    window.setTimeout(() => {
      setBackupNotice((curr) => (curr && curr.text === text ? null : curr));
    }, 5000);
  }, []);

  const handleExportBackup = useCallback(() => {
    soundEngine.playClick();
    try {
      const json = serializeProgressBackup(mastery, mistakes);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const datePart = new Date().toISOString().slice(0, 10);
      const link = document.createElement('a');
      link.href = url;
      link.download = `jnu-agri-physics-backup-${datePart}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showBackupFeedback('success', 'ব্যাকআপ ফাইল ডাউনলোড হয়েছে');
    } catch {
      showBackupFeedback('error', 'ব্যাকআপ ডাউনলোড করা যায়নি');
    }
  }, [mastery, mistakes, showBackupFeedback]);

  const handleRestoreFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const text = typeof reader.result === 'string' ? reader.result : '';
          const parsed = parseProgressBackup(text);
          setMastery(parsed.mastery);
          setMistakes(parsed.mistakes);
          saveMastery(parsed.mastery);
          saveMistakes(parsed.mistakes);
          soundEngine.playClick();
          showBackupFeedback(
            'success',
            `রিস্টোর সম্পন্ন: ${toBnDigits(parsed.masteredCount)}টি ইউনিক প্রশ্ন ও ${toBnDigits(parsed.mistakeCount)}টি ভুল`
          );
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'সঠিক ব্যাকআপ ফাইল নয়';
          showBackupFeedback('error', msg);
        }
      };
      reader.onerror = () => {
        showBackupFeedback('error', 'ফাইল পড়া যায়নি');
      };
      reader.readAsText(file);
    },
    [showBackupFeedback]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Compact 3-Zone Top Header */}
      <header className="sticky top-0 z-30 h-14 bg-white/92 dark:bg-[#0B1120]/92 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-sm sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            জবি &lsquo;ক&rsquo; + কৃষি গুচ্ছ পদার্থবিজ্ঞান
          </a>

          {/* Zone 2: Concise Live Unique Mastery Progress Readout */}
          <div
            data-testid="header-mastery-summary"
            className="hidden md:flex items-center gap-2 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 font-mono-num whitespace-nowrap"
          >
            <span>কমপ্লিট টাইপ:</span>
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              {toBnDigits(totalStats.completedTypes)}/{toBnDigits(ALL_TYPES.length)}
            </span>
            <span aria-hidden="true">·</span>
            <span>ইউনিক প্রশ্ন:</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {toBnDigits(totalStats.masteredQs)}/{toBnDigits(totalStats.totalUniqueAll)}
            </span>
          </div>

          {/* Zone 3: Sound & Theme Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'সাউন্ড মিউট করুন' : 'সাউন্ড চালু করুন'}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'সাউন্ড চালু' : 'মিউট'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'হোয়াইট মোডে যান' : 'ডার্ক মোডে যান'}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {theme === 'dark' ? 'হোয়াইট মোড' : 'ডার্ক মোড'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Compact Editorial Hero Header */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium text-slate-500 dark:text-slate-400">
              জবি &lsquo;ক&rsquo; + কৃষি গুচ্ছ প্রশ্নব্যাংক এনালাইসিস · {toBnDigits(CHAPTERS.length)} অধ্যায় · {toBnDigits(ALL_TYPES.length)}টি সেলফ-সাফিশিয়েন্ট মাস্টার টাইপ
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight text-balance">
              জবি &lsquo;ক&rsquo; ও কৃষি গুচ্ছের {toBnDigits(ALL_TYPES.length)}টি মাস্টার টাইপ
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
              প্রতিটি টাইপে ১০-সেকেন্ড ক্যালকুলেটর-ছাড়া শর্টকাট, আসল জবি-কৃষি সমাধান, ভুলের খাতা এবং নেগেটিভ মার্কিংসহ ১৫ প্রশ্নের মিনি মক টেস্ট।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRandomChapterPractice}
              className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>র‍্যান্ডম ৩৭.৫s প্র্যাকটিস</span>
            </button>

            <button
              type="button"
              data-testid="open-mock-test-btn"
              onClick={() => {
                soundEngine.playClick();
                setShowMockModal(true);
              }}
              className="inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-violet-600 dark:hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>মক টেস্ট (১৫ প্রশ্ন)</span>
            </button>

            <button
              type="button"
              data-testid="open-mistake-notebook-btn"
              onClick={() => {
                soundEngine.playClick();
                setShowMistakeModal(true);
              }}
              className={`inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                mistakes.length > 0
                  ? 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-800 dark:bg-rose-950/45 dark:hover:bg-rose-950/70 dark:border-rose-800/80 dark:text-rose-200'
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-200'
              }`}
            >
              <BookMarked className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>ভুলের খাতা ({toBnDigits(mistakes.length)})</span>
            </button>

            {totalStats.total > 0 && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-rose-700 hover:border-rose-200 dark:hover:text-rose-400 dark:hover:border-rose-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>রিসেট</span>
              </button>
            )}

            {confirmReset && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs">
                <span className="font-semibold text-rose-800 dark:text-rose-200">সব স্কোর মুছবে?</span>
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-700 cursor-pointer"
                >
                  হ্যাঁ
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                >
                  না
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 11 Chapter Tabs Bar */}
        <section aria-label="অধ্যায় নির্বাচন" className="space-y-3.5">
          <div
            role="tablist"
            aria-label={`পদার্থবিজ্ঞান ${toBnDigits(CHAPTERS.length)} অধ্যায়`}
            className="flex items-center gap-2 overflow-x-auto md:flex-wrap no-scrollbar pb-1"
          >
            {CHAPTERS.map((ch) => {
              const isActive = ch.id === activeChapter && !(searchQuery.trim() && searchAllChapters);
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  data-chapter-tab={ch.id}
                  aria-selected={isActive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveChapter(ch.id);
                    setSearchAllChapters(false);
                  }}
                  className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                    isActive
                      ? 'bg-indigo-600 border-indigo-600 text-white dark:bg-indigo-500 dark:border-indigo-500'
                      : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <span>{ch.nameBn}</span>
                  <span
                    className={`font-mono-num text-xs ${
                      isActive
                        ? 'text-indigo-100'
                        : chapterCompletionMap[ch.id].percent === 100
                          ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                          : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {chapterCompletionMap[ch.id].percent > 0
                      ? `(${toBnDigits(chapterCompletionMap[ch.id].percent)}%)`
                      : `(${toBnDigits(ch.typeCount)})`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Exam Focus Filter + Tier Filter + Live Search Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Exam Focus Segmented Filter */}
              <div
                role="group"
                aria-label="পরীক্ষা অনুযায়ী ফিল্টার"
                data-testid="exam-focus-filter"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-x-auto max-w-full"
              >
                {(
                  [
                    { id: 'all', label: 'সব পরীক্ষা' },
                    { id: 'both', label: EXAM_FOCUS_LABELS.both },
                    { id: 'jnu', label: EXAM_FOCUS_LABELS.jnu },
                    { id: 'agri', label: EXAM_FOCUS_LABELS.agri },
                  ] as const
                ).map((ef) => {
                  const active = examFocusFilter === ef.id;
                  return (
                    <button
                      key={ef.id}
                      type="button"
                      data-testid={`exam-filter-${ef.id}`}
                      aria-pressed={active}
                      onClick={() => {
                        soundEngine.playClick();
                        setExamFocusFilter(ef.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {ef.label}
                    </button>
                  );
                })}
              </div>

              {/* Tier Segmented Filter */}
              <div
                role="group"
                aria-label="গুরুত্ব অনুযায়ী ফিল্টার"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-x-auto max-w-full"
              >
                {(
                  [
                    { id: 'all', label: 'সব গুরুত্ব' },
                    { id: 'high', label: TIER_LABELS.high },
                    { id: 'medium', label: TIER_LABELS.medium },
                    { id: 'low', label: TIER_LABELS.low },
                  ] as const
                ).map((t) => {
                  const active = tierFilter === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        soundEngine.playClick();
                        setTierFilter(t.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Search Input */}
            <div className="relative flex-1 lg:max-w-xs">
              <label htmlFor="physics-search" className="sr-only">
                টাইপ, সূত্র বা জবি-কৃষি সাল খুঁজুন
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="physics-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="সূত্র বা টপিক খুঁজুন (যেমন: কালার কোড, কার্নো, ভেক্টর, দোলক ঘড়ি, বোরন)..."
                className="w-full h-10 pl-10 pr-9 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchAllChapters(false);
                  }}
                  aria-label="সার্চ মুছুন"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Active Chapter Context Strip + Expand/Collapse All */}
        <section className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
              {searchQuery.trim() && searchAllChapters ? (
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  সব {toBnDigits(CHAPTERS.length)} অধ্যায়ে সার্চ ফলাফল ({toBnDigits(filteredTypes.length)}টি টাইপ)
                </span>
              ) : (
                <>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {currentChapterMeta.nameBn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentChapterMeta.paperInfo}</span>
                </>
              )}
            </div>
            {!(searchQuery.trim() && searchAllChapters) && (
              <div className="inline-flex flex-wrap items-center gap-2">
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{currentChapterMeta.examHighlight}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  অধ্যায় সম্পন্ন: {toBnDigits(chapterStats.completedTypes)}/{toBnDigits(chapterStats.typeCount)} টাইপ · ইউনিক: {toBnDigits(chapterStats.masteredQs)}/{toBnDigits(chapterStats.totalUniqueQs)} ({toBnDigits(chapterStats.percent)}%)
                </span>
              </div>
            )}
          </div>

          {filteredTypes.length > 0 && (
            <button
              type="button"
              onClick={toggleExpandAllVisible}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:text-violet-900 dark:hover:text-violet-300 cursor-pointer whitespace-nowrap"
            >
              {allVisibleExpanded ? (
                <>
                  <ChevronsDownUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>সব বিস্তারিত বন্ধ করো</span>
                </>
              ) : (
                <>
                  <ChevronsUpDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>সব বিস্তারিত খোলো</span>
                </>
              )}
            </button>
          )}
        </section>

        {/* Master Type Cards List */}
        <section aria-label="মাস্টার টাইপ তালিকা" className="space-y-4">
          {filteredTypes.length > 0 ? (
            filteredTypes.map((item) => (
              <TypeCard
                key={item.id}
                item={item}
                displayNumber={getTypeDisplayNumber(item.id)}
                mastery={mastery[item.id]}
                uniqueTotal={getUniqueDeckLength(item.id)}
                isExpanded={Boolean(expandedIds[item.id])}
                onToggleExpand={toggleExpand}
                onStartPractice={handleStartPractice}
              />
            ))
          ) : (
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                এই ফিল্টারে কোনো টাইপ পাওয়া যায়নি
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {crossChapterMatchCount > 0
                  ? `তবে অন্য অধ্যায় মিলিয়ে "${searchQuery}" দিয়ে ${toBnDigits(crossChapterMatchCount)}টি টাইপ পাওয়া গেছে।`
                  : 'পরীক্ষা ফোকাস, গুরুত্ব বা অনুসন্ধান শব্দ পরিবর্তন করে আবার চেষ্টা করো।'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                {crossChapterMatchCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setSearchAllChapters(true)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
                  >
                    সব {toBnDigits(CHAPTERS.length)} অধ্যায়ে দেখো ({toBnDigits(crossChapterMatchCount)})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setTierFilter('all');
                    setExamFocusFilter('all');
                    setSearchQuery('');
                    setSearchAllChapters(false);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  ফিল্টার রিসেট করো
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Quiet Academic Footer */}
      <footer className="mt-10 border-t border-slate-200/80 dark:border-slate-800 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>জবি &lsquo;ক&rsquo; + কৃষি গুচ্ছ পদার্থবিজ্ঞান · {toBnDigits(CHAPTERS.length)} অধ্যায় · {toBnDigits(ALL_TYPES.length)} মাস্টার টাইপ</span>
            <span>ক্যালকুলেটর ছাড়া ৩৭.৫ সেকেন্ডে সমাধান ও নেগেটিভ মার্কিং মক টেস্ট অনুশীলন</span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-800/70 text-xs">
            <span className="text-slate-400 dark:text-slate-500">
              অন্য ব্রাউজার বা ডিভাইসে প্রগ্রেস নিতে ব্যাকআপ ফাইল ব্যবহার করো
            </span>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <input
                ref={restoreInputRef}
                data-testid="restore-file-input"
                type="file"
                accept="application/json,.json"
                onChange={handleRestoreFileChange}
                className="sr-only"
                aria-label="ব্যাকআপ JSON ফাইল আপলোড করো"
              />
              <button
                type="button"
                data-testid="backup-progress-btn"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
                <span>ব্যাকআপ</span>
              </button>
              <button
                type="button"
                data-testid="restore-progress-btn"
                onClick={() => restoreInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>রিস্টোর</span>
              </button>
            </div>
          </div>

          {backupNotice && (
            <div
              role="status"
              data-testid="backup-status-msg"
              className={`text-center sm:text-right text-xs font-semibold ${
                backupNotice.kind === 'success'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {backupNotice.text}
            </div>
          )}
        </div>
      </footer>

      {/* Interactive 37.5s Finite Unique-Deck Practice Modal */}
      {activePracticeItem && masteryQueue && (
        <PracticeModal
          item={activePracticeItem}
          displayNumber={getTypeDisplayNumber(activePracticeItem.id)}
          chapterNameBn={
            CHAPTERS.find((c) => c.id === activePracticeItem.chapterId)?.nameBn ??
            currentChapterMeta.nameBn
          }
          queueState={masteryQueue}
          masteredCount={
            getTypeCompletionStats(
              mastery[activePracticeItem.id],
              masteryQueue.totalUnique
            ).masteredCount
          }
          nextTypeItem={nextUnmasteredInChapter}
          chapterAllComplete={chapterAllComplete}
          onAnswer={handleAnswer}
          onUndoAnswer={handleUndoAnswer}
          onNextQuestion={handleNextQuestion}
          onGoToNextType={handleGoToNextType}
          onRestartType={handleRestartType}
          onClose={() => {
            lastAnswerSnapshotRef.current = null;
            setActivePracticeItem(null);
            setMasteryQueue(null);
          }}
        />
      )}

      {/* Mistake Notebook Modal */}
      {showMistakeModal && (
        <MistakeNotebookModal
          mistakes={mistakes}
          onResolveMistake={handleResolveMistake}
          onRemoveMistake={handleRemoveMistake}
          onClearAll={handleClearAllMistakes}
          onJumpToType={handleJumpToType}
          onClose={() => setShowMistakeModal(false)}
        />
      )}

      {/* 15-Question Timed Mini-Mock Modal */}
      {showMockModal && (
        <MockTestModal
          activeChapter={activeChapter}
          onCompleteMock={handleCompleteMock}
          onJumpToType={handleJumpToType}
          onClose={() => setShowMockModal(false)}
        />
      )}
    </div>
  );
}
