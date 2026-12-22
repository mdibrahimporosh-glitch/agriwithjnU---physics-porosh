import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  RotateCcw,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { getChapterMeta, getTypeById, toBnDigits } from '../data/index';
import type { MistakeRecord } from '../types/physics';
import { soundEngine } from '../utils/sound';
import { MathText } from './MathText';

interface MistakeNotebookModalProps {
  mistakes: MistakeRecord[];
  onResolveMistake: (signature: string, typeId: number) => void;
  onRemoveMistake: (signature: string) => void;
  onClearAll: () => void;
  onJumpToType: (typeId: number) => void;
  onClose: () => void;
}

const OPTION_LETTERS = ['ক', 'খ', 'গ', 'ঘ'];

export const MistakeNotebookModal: React.FC<MistakeNotebookModalProps> = ({
  mistakes,
  onResolveMistake,
  onRemoveMistake,
  onClearAll,
  onJumpToType,
  onClose,
}) => {
  const [practiceRecord, setPracticeRecord] = useState<MistakeRecord | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [expandedSigs, setExpandedSigs] = useState<Record<string, boolean>>({});
  const [confirmClear, setConfirmClear] = useState<boolean>(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (practiceRecord) {
          setPracticeRecord(null);
          setSelectedIndex(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [practiceRecord, onClose]);

  const startRetry = (rec: MistakeRecord) => {
    soundEngine.playClick();
    setPracticeRecord(rec);
    setSelectedIndex(null);
  };

  const handleRetryAnswer = (idx: number) => {
    if (!practiceRecord || selectedIndex !== null) return;
    setSelectedIndex(idx);
    const isCorrect = idx === practiceRecord.question.correctIndex;
    if (isCorrect) {
      soundEngine.playCorrect();
      onResolveMistake(practiceRecord.signature, practiceRecord.typeId);
    } else {
      soundEngine.playWrong();
    }
  };

  const handleNextRetry = () => {
    soundEngine.playClick();
    if (mistakes.length === 0) {
      setPracticeRecord(null);
      setSelectedIndex(null);
      return;
    }
    const nextRec =
      mistakes.find((m) => m.signature !== practiceRecord?.signature) ?? mistakes[0];
    setPracticeRecord(nextRec);
    setSelectedIndex(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mistake-notebook-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-testid="mistake-notebook-modal"
        className="w-full max-w-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70">
          <div className="flex items-center gap-2.5 min-w-0">
            {practiceRecord && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPracticeRecord(null);
                  setSelectedIndex(null);
                }}
                aria-label="তালিকায় ফিরুন"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <BookMarked className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="mistake-notebook-title"
                className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 truncate"
              >
                {practiceRecord ? 'ভুল প্রশ্ন পুনরায় প্র্যাকটিস' : `ভুলের খাতা (${toBnDigits(mistakes.length)})`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {practiceRecord
                  ? 'সঠিক উত্তর দিলেই প্রশ্নটি ভুলের খাতা থেকে স্বয়ংক্রিয়ভাবে মুছে যাবে'
                  : 'ভুল হওয়া প্রশ্নগুলো এখানে জমা থাকে — আবার সঠিকভাবে সমাধান করলে মুছে যাবে'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ভুলের খাতা বন্ধ করুন"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {practiceRecord ? (
            // Re-Practice Mode
            (() => {
              const q = practiceRecord.question;
              const typeMeta = getTypeById(practiceRecord.typeId);
              const isAnswered = selectedIndex !== null;
              const isCorrect = isAnswered && selectedIndex === q.correctIndex;

              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                      <span className="font-mono-num">টাইপ #{toBnDigits(practiceRecord.typeId)}</span>
                      {typeMeta?.title && (
                        <>
                          {' · '}
                          <MathText text={typeMeta.title} />
                        </>
                      )}
                    </span>
                  </div>

                  <div className="text-base sm:text-[17px] font-semibold text-slate-900 dark:text-slate-50 leading-relaxed">
                    <MathText text={q.prompt} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((opt, idx) => {
                      const isThisSelected = selectedIndex === idx;
                      const isThisCorrect = idx === q.correctIndex;
                      let optClass =
                        'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-700/90 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30';

                      if (isAnswered) {
                        if (isThisCorrect) {
                          optClass =
                            'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                        } else if (isThisSelected && !isThisCorrect) {
                          optClass =
                            'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-100';
                        } else {
                          optClass =
                            'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={`${q.signature}-retry-${idx}`}
                          type="button"
                          data-testid={`mistake-retry-option-${idx}`}
                          data-correct={isThisCorrect ? 'true' : 'false'}
                          disabled={isAnswered}
                          onClick={() => handleRetryAnswer(idx)}
                          className={`flex items-center justify-between gap-3 w-full min-h-[52px] px-4 py-3 rounded-xl border text-left transition-colors ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          } ${optClass}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 ${
                                isAnswered && isThisCorrect
                                  ? 'bg-emerald-600 text-white'
                                  : isAnswered && isThisSelected && !isThisCorrect
                                    ? 'bg-rose-600 text-white'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {OPTION_LETTERS[idx]}
                            </span>
                            <span className="text-sm font-medium leading-snug break-words">
                              <MathText text={opt} />
                            </span>
                          </div>
                          {isAnswered && isThisCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                          {isAnswered && isThisSelected && !isThisCorrect && (
                            <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="space-y-3 pt-1">
                      <div
                        className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${
                          isCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                            : 'bg-rose-50 dark:bg-rose-950/45 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>দারুণ! সঠিক উত্তর দিয়েছ — প্রশ্নটি ভুলের খাতা থেকে ক্লিয়ার হয়ে গেছে।</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                            <span>আবার ভুল হয়েছে — নিচের সমাধান দেখে আরেকবার চেষ্টা করো।</span>
                          </>
                        )}
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-slate-100">ব্যবহৃত সূত্র: </span>
                          <MathText text={q.explanation.formulaUsed} />
                        </div>
                        {q.explanation.steps.map((st, sIdx) => (
                          <div key={sIdx}>
                            <MathText text={st} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          ) : mistakes.length === 0 ? (
            // Clean Empty State
            <div className="py-10 text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                কোনো অমীমাংসিত ভুল নেই!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                ৩৭.৫ সেকেন্ডের প্র্যাকটিস বা ১৫ প্রশ্নের মক টেস্টে কোনো উত্তর ভুল হলে তা স্বয়ংক্রিয়ভাবে এখানে জমা হবে।
              </p>
            </div>
          ) : (
            // Mistake List
            <div className="space-y-3">
              {mistakes.map((rec) => {
                const typeMeta = getTypeById(rec.typeId);
                const chMeta = typeMeta ? getChapterMeta(typeMeta.chapterId) : undefined;
                const isExp = Boolean(expandedSigs[rec.signature]);
                const wrongOpt = rec.question.options[rec.selectedIndex];
                const correctOpt = rec.question.options[rec.question.correctIndex];

                return (
                  <div
                    key={rec.signature}
                    data-testid={`mistake-item-${rec.typeId}`}
                    className="rounded-xl bg-slate-50/80 dark:bg-slate-900/65 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-indigo-700 dark:text-indigo-400 font-mono-num">
                          টাইপ #{toBnDigits(rec.typeId)}
                        </span>
                        {chMeta && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{chMeta.nameBn}</span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToType(rec.typeId)}
                        className="text-xs font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
                      >
                        টাইপটি দেখো
                      </button>
                    </div>

                    <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                      <MathText text={rec.question.prompt} />
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-[13px]">
                      <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/70 px-3 py-2 text-rose-900 dark:text-rose-200">
                        <span className="font-semibold block text-[11px] text-rose-600 dark:text-rose-400 mb-0.5">
                          তোমার ভুল উত্তর:
                        </span>
                        <MathText text={wrongOpt ?? '—'} />
                      </div>
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/70 px-3 py-2 text-emerald-900 dark:text-emerald-200">
                        <span className="font-semibold block text-[11px] text-emerald-600 dark:text-emerald-400 mb-0.5">
                          সঠিক উত্তর:
                        </span>
                        <MathText text={correctOpt ?? '—'} />
                      </div>
                    </div>

                    {isExp && (
                      <div className="rounded-lg bg-white dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-slate-100">সূত্র: </span>
                          <MathText text={rec.question.explanation.formulaUsed} />
                        </div>
                        {rec.question.explanation.steps.map((st, idx) => (
                          <div key={idx}>
                            <MathText text={st} />
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          data-testid={`retry-mistake-btn-${rec.typeId}`}
                          onClick={() => startRetry(rec)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>আবার প্র্যাকটিস করো</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSigs((prev) => ({
                              ...prev,
                              [rec.signature]: !prev[rec.signature],
                            }))
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <span>{isExp ? 'ব্যাখ্যা লুকাও' : 'ব্যাখ্যা দেখো'}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${isExp ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onRemoveMistake(rec.signature);
                        }}
                        aria-label="তালিকা থেকে মুছুন"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>মুছো</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
          {practiceRecord ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setPracticeRecord(null);
                  setSelectedIndex(null);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                তালিকায় ফিরুন
              </button>
              {mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={handleNextRetry}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <span>পরবর্তী ভুল প্রশ্ন ({toBnDigits(mistakes.length)})</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                {mistakes.length > 0 && !confirmClear && (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>সব মুছো</span>
                  </button>
                )}
                {confirmClear && (
                  <div className="inline-flex items-center gap-2 text-xs">
                    <span className="font-semibold text-rose-700 dark:text-rose-300">সব ভুল মুছবে?</span>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onClearAll();
                        setConfirmClear(false);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer"
                    >
                      হ্যাঁ
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300 cursor-pointer"
                    >
                      না
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {mistakes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startRetry(mistakes[0])}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>সব ভুল প্র্যাকটিস করো</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  বন্ধ করো
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
