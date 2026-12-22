import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { CHAPTERS, getTypeById, toBnDigits } from '../data/index';
import type {
  ChapterId,
  MockEvaluation,
  MockQuestionItem,
  MockTestScope,
} from '../types/physics';
import {
  buildMockTest,
  evaluateMockTest,
  formatMockClockBengali,
  formatScoreBengali,
  MOCK_DURATION_SECONDS,
  MOCK_QUESTION_COUNT,
} from '../utils/mockTest';
import { soundEngine } from '../utils/sound';
import { MathText } from './MathText';

interface MockTestModalProps {
  activeChapter: ChapterId;
  onCompleteMock: (
    questions: MockQuestionItem[],
    answers: Record<number, number>,
    evaluation: MockEvaluation
  ) => void;
  onJumpToType: (typeId: number) => void;
  onClose: () => void;
}

const OPTION_LETTERS = ['ক', 'খ', 'গ', 'ঘ'];

export const MockTestModal: React.FC<MockTestModalProps> = ({
  activeChapter,
  onCompleteMock,
  onJumpToType,
  onClose,
}) => {
  const [scope, setScope] = useState<MockTestScope>('all');
  const [questions, setQuestions] = useState<MockQuestionItem[]>(() => buildMockTest('all'));
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(MOCK_DURATION_SECONDS);
  const [submittedEval, setSubmittedEval] = useState<MockEvaluation | null>(null);
  const [showFullReview, setShowFullReview] = useState<boolean>(false);
  const [showAllWeakTypes, setShowAllWeakTypes] = useState<boolean>(false);

  const activeChapterMeta = useMemo(
    () => CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0],
    [activeChapter]
  );

  const startFreshTest = (nextScope: MockTestScope) => {
    soundEngine.playClick();
    setScope(nextScope);
    setQuestions(buildMockTest(nextScope));
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(MOCK_DURATION_SECONDS);
    setSubmittedEval(null);
    setShowFullReview(false);
    setShowAllWeakTypes(false);
  };

  const handleSubmit = () => {
    if (submittedEval) return;
    soundEngine.playClick();
    const evaluation = evaluateMockTest(questions, answers);
    setSubmittedEval(evaluation);
    onCompleteMock(questions, answers, evaluation);
  };

  // Live 11-minute exam countdown; auto-submits at 00:00
  useEffect(() => {
    if (submittedEval) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submittedEval]);

  useEffect(() => {
    if (secondsLeft === 0 && !submittedEval) {
      soundEngine.playOvertimeAlert();
      const evaluation = evaluateMockTest(questions, answers);
      setSubmittedEval(evaluation);
      onCompleteMock(questions, answers, evaluation);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, submittedEval]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const currentItem = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const isTimeCritical = secondsLeft <= 60;
  const isTimeWarning = secondsLeft <= 120 && secondsLeft > 60;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-test-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-testid="mock-test-modal"
        className="w-full max-w-3xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <ClipboardCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="mock-test-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50"
              >
                {submittedEval
                  ? 'মক টেস্ট ফলাফল ও বিশ্লেষণ'
                  : `মিনি মক টেস্ট (${toBnDigits(MOCK_QUESTION_COUNT)} প্রশ্ন · −০.২৫ নেগেটিভ)`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                সঠিক +১ · ভুল −০.২৫ · স্কিপ ০ · ক্যালকুলেটর ছাড়া ১১ মিনিটের পরীক্ষা
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {!submittedEval && (
              <div
                data-testid="mock-timer"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-bold font-mono-num whitespace-nowrap ${
                  isTimeCritical
                    ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                    : isTimeWarning
                      ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                }`}
              >
                {isTimeCritical ? (
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{formatMockClockBengali(secondsLeft)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="মক টেস্ট বন্ধ করুন"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {!submittedEval && currentItem ? (
            <>
              {/* Scope Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80">
                <div
                  role="group"
                  aria-label="মক টেস্টের পরিধি"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
                >
                  <button
                    type="button"
                    onClick={() => scope !== 'all' && startFreshTest('all')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      scope === 'all'
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    সব {toBnDigits(CHAPTERS.length)} অধ্যায় (ব্যালেন্সড)
                  </button>
                  <button
                    type="button"
                    onClick={() => scope !== activeChapter && startFreshTest(activeChapter)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      scope === activeChapter
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    শুধু {activeChapterMeta.nameBn}
                  </button>
                </div>

                <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                  উত্তর দিয়েছ: <strong className="text-slate-900 dark:text-slate-100">{toBnDigits(answeredCount)}/{toBnDigits(questions.length)}</strong>
                </span>
              </div>

              {/* 15 Question Number Pills */}
              <div className="flex flex-wrap items-center gap-1.5" role="navigation" aria-label="প্রশ্ন নম্বর">
                {questions.map((qItem, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[idx] !== undefined;
                  return (
                    <button
                      key={qItem.index}
                      type="button"
                      data-testid={`mock-nav-${idx}`}
                      onClick={() => {
                        soundEngine.playClick();
                        setCurrentIdx(idx);
                      }}
                      className={`w-8 h-8 rounded-lg text-xs font-bold font-mono-num transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-indigo-600 text-white ring-2 ring-indigo-300 dark:ring-indigo-500/60'
                          : isAnswered
                            ? 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-200 border border-indigo-300 dark:border-indigo-700'
                            : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                      }`}
                    >
                      {toBnDigits(idx + 1)}
                    </button>
                  );
                })}
              </div>

              {/* Active Question Stem */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-700 dark:text-indigo-400 font-mono-num">
                    প্রশ্ন {toBnDigits(currentIdx + 1)}/{toBnDigits(questions.length)} · টাইপ #{toBnDigits(currentItem.typeId)}
                  </span>
                  {answers[currentIdx] !== undefined && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setAnswers((prev) => {
                          const next = { ...prev };
                          delete next[currentIdx];
                          return next;
                        });
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                    >
                      উত্তর মুছে স্কিপ করো
                    </button>
                  )}
                </div>

                <div
                  data-testid="mock-question-prompt"
                  className="text-base sm:text-[17px] font-semibold text-slate-900 dark:text-slate-50 leading-relaxed"
                >
                  <MathText text={currentItem.question.prompt} />
                </div>

                {/* 4 Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {currentItem.question.options.map((opt, idx) => {
                    const isSelected = answers[currentIdx] === idx;
                    return (
                      <button
                        key={`${currentItem.question.signature}-mopt-${idx}`}
                        type="button"
                        data-testid={`mock-option-${idx}`}
                        data-correct={idx === currentItem.question.correctIndex ? 'true' : 'false'}
                        onClick={() => {
                          soundEngine.playClick();
                          setAnswers((prev) => ({ ...prev, [currentIdx]: idx }));
                        }}
                        className={`flex items-center gap-3 w-full min-h-[54px] px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-950 dark:text-indigo-100'
                            : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-700/90 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-indigo-50/30 dark:hover:border-indigo-500'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 ${
                            isSelected
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium leading-snug break-words">
                          <MathText text={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : submittedEval ? (
            // Results Breakdown Mode
            <div data-testid="mock-results" className="space-y-5">
              {/* Top Net Score Summary */}
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 shrink-0">
                    <Trophy className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      মোট নম্বর (নেগেটিভ মার্কিংসহ)
                    </div>
                    <div
                      data-testid="mock-net-score"
                      className="text-2xl sm:text-3xl font-bold font-mono-num text-slate-900 dark:text-white"
                    >
                      {formatScoreBengali(submittedEval.netScore)} / {toBnDigits(submittedEval.totalQuestions)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-center font-mono-num">
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900 px-3 py-2">
                    <div className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
                      +{toBnDigits(submittedEval.correctCount)}
                    </div>
                    <div className="text-[11px] font-sans text-emerald-800 dark:text-emerald-300">সঠিক</div>
                  </div>
                  <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900 px-3 py-2">
                    <div className="text-lg font-bold text-rose-700 dark:text-rose-400">
                      −{formatScoreBengali(submittedEval.negativePenalty)}
                    </div>
                    <div className="text-[11px] font-sans text-rose-800 dark:text-rose-300">
                      ভুল ({toBnDigits(submittedEval.wrongCount)})
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-3 py-2">
                    <div className="text-lg font-bold text-slate-700 dark:text-slate-200">
                      {toBnDigits(submittedEval.skippedCount)}
                    </div>
                    <div className="text-[11px] font-sans text-slate-600 dark:text-slate-400">স্কিপ</div>
                  </div>
                </div>
              </div>

              {/* Per-Chapter Breakdown */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  অধ্যায়ভিত্তিক পারফরম্যান্স
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {submittedEval.chapterSummaries.map((ch) => (
                    <div
                      key={ch.chapterId}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs sm:text-[13px]"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {ch.chapterNameBn}
                      </span>
                      <div className="flex items-center gap-2 font-mono-num shrink-0">
                        <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                          ✓{toBnDigits(ch.correct)}
                        </span>
                        <span className="text-rose-600 dark:text-rose-400 font-semibold">
                          ✕{toBnDigits(ch.wrong)}
                        </span>
                        <span className="text-slate-400">
                          −{toBnDigits(ch.skipped)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weak Types One-Click Jump */}
              {submittedEval.weakTypeIds.length > 0 && (() => {
                const wrongTypeSet = new Set<number>(
                  questions
                    .filter((q) => {
                      const sel = answers[q.index];
                      return sel !== undefined && sel !== q.question.correctIndex;
                    })
                    .map((q) => q.typeId)
                );
                const visibleWeakIds = showAllWeakTypes
                  ? submittedEval.weakTypeIds
                  : submittedEval.weakTypeIds.slice(0, 6);
                const hiddenCount = submittedEval.weakTypeIds.length - visibleWeakIds.length;

                return (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        দুর্বল টাইপগুলো এখনই রিভিশন করো (এক ক্লিকে যাও)
                      </h3>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        লাল = ভুল · ধূসর = স্কিপ
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {visibleWeakIds.map((typeId) => {
                        const t = getTypeById(typeId);
                        const isWrongType = wrongTypeSet.has(typeId);
                        return (
                          <button
                            key={typeId}
                            type="button"
                            data-testid={`mock-weak-jump-${typeId}`}
                            onClick={() => onJumpToType(typeId)}
                            className={`inline-flex items-center gap-1.5 max-w-full px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                              isWrongType
                                ? 'bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-950/80 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                                : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/70 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span className="font-mono-num shrink-0">টাইপ #{toBnDigits(typeId)}</span>
                            {t && (
                              <span className="max-w-[210px] truncate">
                                · <MathText text={t.title} />
                              </span>
                            )}
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                          </button>
                        );
                      })}
                      {hiddenCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowAllWeakTypes(true)}
                          className="inline-flex items-center px-3 py-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-semibold text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 cursor-pointer transition-colors"
                        >
                          + আরও {toBnDigits(hiddenCount)}টি দেখাও
                        </button>
                      )}
                      {showAllWeakTypes && submittedEval.weakTypeIds.length > 6 && (
                        <button
                          type="button"
                          onClick={() => setShowAllWeakTypes(false)}
                          className="inline-flex items-center px-3 py-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                        >
                          কম দেখাও
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* Toggleable Answer Key Review */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowFullReview((prev) => !prev)}
                  className="text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  {showFullReview ? 'সব প্রশ্নের সমাধান লুকাও' : 'সব ১৫টি প্রশ্নের উত্তর ও সমাধান দেখো'}
                </button>

                {showFullReview && (
                  <div className="mt-3 space-y-3">
                    {questions.map((qItem) => {
                      const sel = answers[qItem.index];
                      const isRight = sel === qItem.question.correctIndex;
                      const isSkipped = sel === undefined;
                      return (
                        <div
                          key={qItem.index}
                          className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2 text-xs sm:text-[13px]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-700 dark:text-slate-300 font-mono-num">
                              প্রশ্ন {toBnDigits(qItem.index + 1)} · টাইপ #{toBnDigits(qItem.typeId)}
                            </span>
                            {isRight ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" /> সঠিক (+১)
                              </span>
                            ) : isSkipped ? (
                              <span className="text-slate-500 font-semibold">স্কিপ (০)</span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold">
                                <XCircle className="w-3.5 h-3.5" /> ভুল (−০.২৫)
                              </span>
                            )}
                          </div>
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            <MathText text={qItem.question.prompt} />
                          </div>
                          <div className="text-emerald-800 dark:text-emerald-300 font-semibold">
                            সঠিক উত্তর: <MathText text={qItem.question.options[qItem.question.correctIndex]} />
                          </div>
                          {!isRight && !isSkipped && (
                            <div className="text-rose-700 dark:text-rose-300">
                              তোমার উত্তর: <MathText text={qItem.question.options[sel]} />
                            </div>
                          )}
                          <div className="text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                            <MathText text={qItem.question.explanation.steps[0] ?? ''} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
          {!submittedEval ? (
            <>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => {
                    soundEngine.playClick();
                    setCurrentIdx((prev) => Math.max(0, prev - 1));
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>আগের</span>
                </button>
                <button
                  type="button"
                  disabled={currentIdx === questions.length - 1}
                  onClick={() => {
                    soundEngine.playClick();
                    setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1));
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>পরের</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                data-testid="mock-submit-btn"
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>সাবমিট ও ফলাফল দেখো</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => startFreshTest(scope)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>নতুন মক টেস্ট দাও</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                বন্ধ করো
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
