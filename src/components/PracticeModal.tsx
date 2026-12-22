import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Shuffle,
  Trophy,
  Undo2,
  X,
  XCircle,
} from 'lucide-react';
import { toBnDigits } from '../data/chapters';
import type { GeneratedQuestion, PhysicsTypeItem } from '../types/physics';
import { getCurrentQueueQuestion, type MasteryQueueState } from '../utils/masteryQueue';
import { soundEngine } from '../utils/sound';
import {
  formatSmartSecondsBn,
  formatTimerBengali,
  getTimerBreakdown,
  getTimerResultMessage,
  QUIZ_TIME_LIMIT,
  snapHalfSecond,
} from '../utils/timerHelpers';
import { MathText } from './MathText';

interface PracticeModalProps {
  item: PhysicsTypeItem;
  displayNumber: number;
  chapterNameBn: string;
  queueState: MasteryQueueState;
  masteredCount: number;
  nextTypeItem: PhysicsTypeItem | null;
  chapterAllComplete: boolean;
  onAnswer: (isCorrect: boolean, selectedIndex: number, elapsedSeconds: number) => void;
  onUndoAnswer: () => void;
  onNextQuestion: () => void;
  onGoToNextType: () => void;
  onRestartType: () => void;
  onClose: () => void;
}

const OPTION_LETTERS = ['ক', 'খ', 'গ', 'ঘ'];

export const PracticeModal: React.FC<PracticeModalProps> = ({
  item,
  displayNumber,
  chapterNameBn,
  queueState,
  masteredCount,
  nextTypeItem,
  chapterAllComplete,
  onAnswer,
  onUndoAnswer,
  onNextQuestion,
  onGoToNextType,
  onRestartType,
  onClose,
}) => {
  const question: GeneratedQuestion | null = getCurrentQueueQuestion(queueState);
  const isComplete = queueState.phase === 'complete';
  const isRetryRound = queueState.phase === 'retry';

  const resetKey = `${queueState.typeId}-${queueState.roundNumber}-${queueState.cursor}-${question?.signature ?? 'done'}`;

  const [answerState, setAnswerState] = useState<{
    key: string;
    selectedIndex: number;
    elapsedAtAnswer: number;
  } | null>(null);
  const [timerState, setTimerState] = useState<{ key: string; elapsed: number }>({
    key: resetKey,
    elapsed: 0,
  });
  const [undoUsedKey, setUndoUsedKey] = useState<string | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const overtimeAlertedRef = useRef<boolean>(false);

  // Synchronously derive state scoped to resetKey so Next Question / Enter / Retry never flashes the previous selection for even 1 paint frame
  const selectedIndex = answerState?.key === resetKey ? answerState.selectedIndex : null;
  const elapsedAtAnswer = answerState?.key === resetKey ? answerState.elapsedAtAnswer : 0;
  const elapsedSeconds = timerState.key === resetKey ? timerState.elapsed : 0;
  const hasUsedUndo = undoUsedKey === resetKey;

  // Reset clock anchor & timerState whenever a new question arrives
  useEffect(() => {
    startTimeRef.current = Date.now();
    overtimeAlertedRef.current = false;
    setTimerState({ key: resetKey, elapsed: 0 });
  }, [resetKey]);

  // Drift-free 0.5s tick: 0..37.5s normal countdown, >37.5s extra time (NEVER auto-reveals or locks!)
  useEffect(() => {
    if (isComplete || !question || selectedIndex !== null) return;
    const timer = window.setInterval(() => {
      const rawElapsed = (Date.now() - startTimeRef.current) / 1000;
      const snappedElapsed = snapHalfSecond(rawElapsed);
      if (snappedElapsed > QUIZ_TIME_LIMIT && !overtimeAlertedRef.current) {
        overtimeAlertedRef.current = true;
        soundEngine.playOvertimeAlert();
      }
      setTimerState((prev) =>
        prev.key === resetKey && prev.elapsed === snappedElapsed
          ? prev
          : { key: resetKey, elapsed: snappedElapsed }
      );
    }, 250);
    return () => window.clearInterval(timer);
  }, [isComplete, question, selectedIndex, resetKey]);

  // Keyboard support: Escape to close, 1-4 to pick, Z to undo misclick, Enter for next
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (isComplete || !question) return;
      if (selectedIndex === null) {
        if (e.key >= '1' && e.key <= '4') {
          const idx = Number(e.key) - 1;
          if (idx < question.options.length) {
            handleSelect(idx);
          }
        }
      } else {
        if (e.key === 'Enter') {
          e.preventDefault();
          soundEngine.playClick();
          onNextQuestion();
        } else if (
          (e.key === 'z' || e.key === 'Z') &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.altKey &&
          !hasUsedUndo
        ) {
          const targetTag = (e.target as HTMLElement | null)?.tagName;
          if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') {
            return;
          }
          e.preventDefault();
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete, selectedIndex, question, elapsedSeconds, elapsedAtAnswer, hasUsedUndo, resetKey]);

  const handleSelect = (idx: number) => {
    if (isComplete || !question || selectedIndex !== null) return;
    const exactElapsed = Math.max(0.5, snapHalfSecond((Date.now() - startTimeRef.current) / 1000));
    setTimerState({ key: resetKey, elapsed: exactElapsed });
    setAnswerState({ key: resetKey, selectedIndex: idx, elapsedAtAnswer: exactElapsed });
    const isCorrect = idx === question.correctIndex;
    if (isCorrect) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
    onAnswer(isCorrect, idx, exactElapsed);
  };

  const handleUndo = () => {
    if (isComplete || !question || selectedIndex === null || hasUsedUndo) return;
    soundEngine.playClick();
    // Resume countdown from the exact paused elapsed time
    startTimeRef.current = Date.now() - elapsedAtAnswer * 1000;
    overtimeAlertedRef.current = elapsedAtAnswer > QUIZ_TIME_LIMIT;
    setTimerState({ key: resetKey, elapsed: elapsedAtAnswer });
    setAnswerState(null);
    setUndoUsedKey(resetKey);
    onUndoAnswer();
  };

  const isAnswered = selectedIndex !== null;
  const isCorrect = isAnswered && question !== null && selectedIndex === question.correctIndex;
  const activeElapsed = isAnswered ? elapsedAtAnswer : elapsedSeconds;
  const { normalLeft, extraElapsed, isOvertime, progressPercent } = getTimerBreakdown(activeElapsed);
  const secondsLeftDisplay = isOvertime ? -extraElapsed : normalLeft;
  const isWarning = !isOvertime && normalLeft <= 10;

  const currentPosBn = toBnDigits(Math.min(queueState.cursor + 1, Math.max(1, queueState.queue.length)));
  const roundLenBn = toBnDigits(queueState.queue.length);
  const isLastInRound = queueState.cursor >= queueState.queue.length - 1;
  const nextBtnLabel = !isAnswered
    ? 'পরে করো'
    : isLastInRound
      ? queueState.wrongQueue.length > 0
        ? 'ভুলের রিভিশন শুরু করো'
        : 'ফলাফল দেখো'
      : 'পরবর্তী প্রশ্ন';

  const roundLabelDesktop = isComplete
    ? '১০০% কমপ্লিট'
    : isRetryRound
      ? `ভুলের রিভিশন (রাউন্ড ${toBnDigits(queueState.roundNumber)}) · ${currentPosBn}/${roundLenBn}`
      : `ইউনিক রাউন্ড · ${currentPosBn}/${roundLenBn}`;

  const roundLabelMobile = isComplete
    ? '১০০% কমপ্লিট'
    : isRetryRound
      ? `রিভিশন (রাউন্ড ${toBnDigits(queueState.roundNumber)}) · ${currentPosBn}/${roundLenBn}`
      : `ইউনিক · ${currentPosBn}/${roundLenBn}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-testid="practice-modal"
        className="w-full max-w-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Modal Header: 2-row stable layout so extra-time badge never squeezes or shifts the title */}
        <div className="px-5 py-3.5 sm:py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-indigo-700 dark:text-indigo-400 font-mono-num shrink-0">
                টাইপ #{toBnDigits(displayNumber)}
              </span>
              <span aria-hidden="true">·</span>
              <span
                data-testid="quiz-round-badge"
                className={`font-semibold font-mono-num shrink-0 ${
                  isComplete
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : isRetryRound
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="hidden sm:inline">{roundLabelDesktop}</span>
                <span className="sm:hidden">{roundLabelMobile}</span>
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* 37.5s Normal Countdown & Extra Time Counter (hidden on completion view) */}
              {!isComplete && (
                <div
                  data-testid="quiz-timer"
                  data-overtime={isOvertime ? 'true' : 'false'}
                  aria-live="off"
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-bold font-mono-num whitespace-nowrap shrink-0 transition-colors ${
                    isOvertime
                      ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                      : isWarning
                        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {isOvertime ? (
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{formatTimerBengali(secondsLeftDisplay)}</span>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label={`টাইপ ${toBnDigits(displayNumber)} প্র্যাকটিস বন্ধ করুন`}
                className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <h2
            id="practice-modal-title"
            className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug"
          >
            <MathText text={item.title} />
          </h2>
        </div>

        {/* 37.5s Normal Timer Progress Bar */}
        {!isComplete && (
          <div
            className="h-1 w-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden shrink-0"
            aria-hidden="true"
          >
            <div
              data-testid="quiz-timer-bar"
              className={`h-full transition-all duration-200 ease-linear ${
                isOvertime
                  ? 'bg-rose-500 dark:bg-rose-500'
                  : isWarning
                    ? 'bg-amber-500 dark:bg-amber-400'
                    : 'bg-indigo-600 dark:bg-indigo-400'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* Modal Body */}
        {isComplete ? (
          /* 100% Type Completion Screen */
          <div
            data-testid="type-complete-screen"
            className="p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col items-center text-center space-y-6"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400">
              <Trophy className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-2 max-w-md">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-800 dark:text-emerald-300 leading-snug">
                অভিনন্দন! টাইপ #{toBnDigits(displayNumber)} — ১০০% কমপ্লিট ✓
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                এই টাইপের সব ইউনিক প্রশ্ন সফলভাবে সমাধান করা শেষ।
              </p>
            </div>

            {/* 3 Concise Completion Stat Cards */}
            <div className="w-full max-w-lg grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono-num">
              <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/70 px-4 py-3.5">
                <div className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  {toBnDigits(queueState.totalUnique)}/{toBnDigits(queueState.totalUnique)}
                </div>
                <div className="text-xs font-sans font-medium text-emerald-900 dark:text-emerald-200 mt-0.5">
                  মোট ইউনিক প্রশ্ন সম্পন্ন
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 px-4 py-3.5">
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {toBnDigits(queueState.firstTryCorrect)}/{toBnDigits(queueState.initialPendingCount)}
                </div>
                <div className="text-xs font-sans font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                  প্রথম চেষ্টায় সঠিক
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 px-4 py-3.5">
                <div className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                  {queueState.retryRounds === 0
                    ? 'প্রথম রাউন্ডেই শেষ'
                    : `${toBnDigits(queueState.retryRounds)}টি রিভিশন`}
                </div>
                <div className="text-xs font-sans font-medium text-slate-600 dark:text-slate-400 mt-1">
                  মোট সময় {formatSmartSecondsBn(queueState.totalElapsedSeconds)} সে.
                </div>
              </div>
            </div>

            {chapterAllComplete && (
              <div
                data-testid="chapter-complete-notice"
                className="w-full max-w-lg flex items-center justify-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/45 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-sm font-semibold text-emerald-800 dark:text-emerald-200"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  দারুণ! &lsquo;{chapterNameBn}&rsquo; অধ্যায়ের সব টাইপ ১০০% কমপ্লিট হয়ে গেছে!
                </span>
              </div>
            )}

            {/* Two Clear Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {nextTypeItem ? (
                <button
                  type="button"
                  data-testid="next-type-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    onGoToNextType();
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>পরবর্তী টাইপে যাও</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="next-type-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>অধ্যায় পেজে ফিরে যাও</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                data-testid="restart-type-btn"
                onClick={() => {
                  soundEngine.playClick();
                  onRestartType();
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>আবার অনুশীলন করো</span>
              </button>
            </div>
          </div>
        ) : question ? (
          <>
            {/* Scrollable Question Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {/* Brief Non-Blocking Shuffled Mistake Retry Banner */}
              {queueState.roundNotice && (
                <div
                  data-testid="retry-round-banner"
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200 bg-amber-50/90 dark:bg-amber-950/45 border border-amber-200 dark:border-amber-800/80 rounded-xl px-3.5 py-2.5"
                >
                  <Shuffle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{queueState.roundNotice}</span>
                </div>
              )}

              {/* Extra time gentle banner (never locks options!) */}
              {isOvertime && !isAnswered && (
                <div
                  data-testid="quiz-overtime-banner"
                  className="flex items-center gap-2 text-xs sm:text-sm font-medium text-rose-700 dark:text-rose-300 bg-rose-50/90 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/70 rounded-xl px-3.5 py-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    নির্ধারিত ৩৭.৫ সেকেন্ড শেষ — এখন অতিরিক্ত সময় (এক্সট্রা টাইম) গণনা হচ্ছে। তবুও সমাধান শেষ করে অপশনে ক্লিক করো!
                  </span>
                </div>
              )}

              {/* Sub-formula compact context */}
              <div
                data-testid="modal-formula-label"
                className="text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                <MathText text={question.formulaLabel} />
              </div>

              {/* Question Stem */}
              <div
                data-testid="quiz-question-prompt"
                className="text-base sm:text-[17px] font-semibold text-slate-900 dark:text-slate-50 leading-relaxed"
              >
                <MathText text={question.prompt} />
              </div>

              {/* 4 Unique MCQ Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4" role="group" aria-label="উত্তরের অপশনসমূহ">
                {question.options.map((opt, idx) => {
                  const isThisSelected = selectedIndex === idx;
                  const isThisCorrect = idx === question.correctIndex;

                  let optClass =
                    'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-700/90 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      optClass =
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    } else if (isThisSelected && !isThisCorrect) {
                      optClass =
                        'bg-rose-50 dark:bg-rose-950/50 border-rose-500 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                    } else {
                      optClass =
                        'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={`${resetKey}-opt-${idx}`}
                      type="button"
                      data-testid={`quiz-option-${idx}`}
                      data-correct={isThisCorrect ? 'true' : 'false'}
                      disabled={isAnswered}
                      onClick={() => handleSelect(idx)}
                      className={`flex items-center justify-between gap-3 w-full min-h-[54px] px-4 py-3 rounded-xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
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
                        <span className="text-sm sm:text-[15px] font-medium leading-snug break-words">
                          <MathText text={opt} />
                        </span>
                      </div>

                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Self-Sufficient Result & Step-by-Step Explanation */}
              {isAnswered && (
                <div
                  data-testid="quiz-explanation"
                  className="space-y-4 pt-2"
                >
                  {/* Result Banner */}
                  <div
                    className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold ${
                      isCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/45 border-rose-200 dark:border-rose-800/80 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="space-y-0.5">
                      <div>{getTimerResultMessage(isCorrect, elapsedAtAnswer)}</div>
                      {!isCorrect && (
                        <div className="text-xs font-normal text-rose-700 dark:text-rose-300/90">
                          প্রশ্নটি এই রাউন্ডের শেষে শাফল করে আবার দেওয়া হবে এবং ভুলের খাতায়ও সংরক্ষিত হয়েছে।
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 3-Part Self-Sufficient Explanation Card */}
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">ব্যবহৃত সূত্র: </span>
                      <MathText text={question.explanation.formulaUsed} />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">কেন এই মানটি বসলো: </span>
                      <MathText text={question.explanation.whyThisValue} />
                    </div>
                    <div className="space-y-1.5 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                      <div className="font-bold text-slate-900 dark:text-slate-100">
                        ক্যালকুলেটর ছাড়া ধাপে ধাপে হিসাব:
                      </div>
                      <ol className="space-y-1.5">
                        {question.explanation.steps.map((st, i) => (
                          <li key={i}>
                            <MathText text={st} />
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-mono-num">
                <span>
                  মাস্টার্ড:{' '}
                  <strong className="text-slate-900 dark:text-slate-100">
                    {toBnDigits(Math.min(masteredCount, queueState.totalUnique))}/{toBnDigits(queueState.totalUnique)}
                  </strong>
                </span>
                {queueState.wrongQueue.length > 0 && (
                  <span className="text-rose-600 dark:text-rose-400 font-semibold">
                    · রিভিশনে {toBnDigits(queueState.wrongQueue.length)}টি
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                {isAnswered && !hasUsedUndo && (
                  <button
                    type="button"
                    data-testid="undo-answer-btn"
                    title="ভুল ক্লিক বাতিল করুন (Z)"
                    onClick={handleUndo}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-amber-50/70 hover:bg-amber-100/80 dark:bg-amber-950/35 dark:hover:bg-amber-950/60 text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Undo2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>আনডু (ভুল ক্লিক)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  বন্ধ করো
                </button>
                <button
                  type="button"
                  data-testid="next-question-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    onNextQuestion();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{nextBtnLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};
