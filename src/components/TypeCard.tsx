import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  Lightbulb,
  Zap,
} from 'lucide-react';
import { EXAM_FOCUS_LABELS, TIER_LABELS, toBnDigits } from '../data/chapters';
import type { ExamFocus, PhysicsTypeItem, PriorityTier, TypeMastery } from '../types/physics';
import { getTypeCompletionStats } from '../utils/storage';
import { MathBlock, MathText } from './MathText';

interface TypeCardProps {
  item: PhysicsTypeItem;
  displayNumber: number;
  mastery?: TypeMastery;
  uniqueTotal: number;
  isExpanded: boolean;
  onToggleExpand: (id: number) => void;
  onStartPractice: (item: PhysicsTypeItem) => void;
}

const TIER_TEXT_STYLES: Record<PriorityTier, string> = {
  high: 'text-rose-700 dark:text-rose-400 font-semibold',
  medium: 'text-amber-700 dark:text-amber-400 font-semibold',
  low: 'text-slate-600 dark:text-slate-400 font-medium',
};

const EXAM_FOCUS_STYLES: Record<ExamFocus, string> = {
  both: 'bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70',
  jnu: 'bg-indigo-50 text-indigo-800 border-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/70',
  agri: 'bg-teal-50 text-teal-800 border-teal-200/80 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800/70',
};

export const TypeCard: React.FC<TypeCardProps> = ({
  item,
  displayNumber,
  mastery,
  uniqueTotal,
  isExpanded,
  onToggleExpand,
  onStartPractice,
}) => {
  const drawerId = `type-drawer-${item.id}`;
  const { masteredCount, percent, isComplete } = getTypeCompletionStats(mastery, uniqueTotal);

  return (
    <article
      data-testid={`type-card-${item.id}`}
      data-exam-focus={item.examFocus}
      data-complete={isComplete ? 'true' : 'false'}
      className={`bg-white dark:bg-[#111827] border rounded-2xl p-4 sm:p-5 transition-colors ${
        isComplete
          ? 'border-emerald-300/90 dark:border-emerald-800/80'
          : 'border-slate-200/90 dark:border-slate-800'
      }`}
    >
      {/* Compact top metadata row + exam focus badge + unique mastery indicator */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-xs sm:text-[13px] mb-1.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 dark:text-slate-400 min-w-0">
          <span className="font-semibold text-indigo-700 dark:text-indigo-400 font-mono-num whitespace-nowrap">
            টাইপ #{toBnDigits(displayNumber)}
          </span>
          <span aria-hidden="true">·</span>
          <span className={`${TIER_TEXT_STYLES[item.tier]} whitespace-nowrap`}>
            {TIER_LABELS[item.tier]} গুরুত্ব
          </span>
          <span
            data-testid={`exam-focus-badge-${item.id}`}
            className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold whitespace-nowrap ${EXAM_FOCUS_STYLES[item.examFocus]}`}
          >
            {EXAM_FOCUS_LABELS[item.examFocus]}
          </span>
          {item.examTags.length > 0 && (
            <>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="w-full sm:w-auto text-slate-500 dark:text-slate-400">
                {item.examTags.join(' · ')}
              </span>
            </>
          )}
        </div>

        <div
          data-testid={`mastery-${item.id}`}
          className="flex items-center gap-1.5 text-xs font-mono-num shrink-0"
        >
          {isComplete ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                ১০০% কমপ্লিট ({toBnDigits(masteredCount)}/{toBnDigits(uniqueTotal)})
              </span>
            </span>
          ) : masteredCount > 0 ? (
            <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {toBnDigits(masteredCount)}/{toBnDigits(uniqueTotal)} ইউনিক ({toBnDigits(percent)}%)
              </span>
            </span>
          ) : (
            <span className="text-slate-400 dark:text-slate-500 whitespace-nowrap">
              ০/{toBnDigits(uniqueTotal)} ইউনিক
            </span>
          )}
        </div>
      </div>

      {/* Slim 3.5px–4px Unique Mastery Progress Bar */}
      <div
        className="h-[3.5px] sm:h-1 w-full rounded-full bg-slate-100 dark:bg-slate-800/90 overflow-hidden mb-2.5"
        aria-hidden="true"
      >
        <div
          data-testid={`type-progress-bar-${item.id}`}
          className={`h-full rounded-full transition-all duration-300 ${
            isComplete
              ? 'bg-emerald-500 dark:bg-emerald-400'
              : masteredCount > 0
                ? 'bg-indigo-500 dark:bg-indigo-400'
                : 'bg-transparent'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Crisp, compact Primary Type Title */}
      <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug mb-3">
        <MathText text={item.title} />
      </h2>

      {/* Full-Width Stacked Sub-Formula Cards (Zero Cutoff / Zero Desktop Scrollbars) */}
      <div className="flex flex-col gap-3 mb-3.5">
        {item.formulas.map((formula, idx) => (
          <div
            key={formula.id}
            className="min-w-0 rounded-xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 px-4 sm:px-5 py-3.5"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold shrink-0 font-mono-num">
                {toBnDigits(idx + 1)}
              </span>
              <span className="text-xs sm:text-[13.5px] font-semibold text-slate-600 dark:text-slate-300 leading-snug">
                <MathText text={formula.label} />
              </span>
            </div>

            <MathBlock latex={formula.latex} />

            {formula.note && (
              <p className="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800/80 text-[13.5px] sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                <MathText text={formula.note} />
              </p>
            )}
          </div>
        ))}
      </div>

      {/* High-Impact 10-Second Speed Shortcut Callout Bar */}
      <div
        data-testid={`speed-shortcut-${item.id}`}
        className="flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-3 rounded-xl border border-amber-200/90 dark:border-amber-800/60 border-l-4 border-l-amber-500 dark:border-l-amber-400 bg-amber-50/90 dark:bg-amber-950/30 px-4 py-3.5 mb-4"
      >
        <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/50 border border-amber-300/70 dark:border-amber-700/60 text-amber-900 dark:text-amber-300 text-xs font-bold shrink-0 whitespace-nowrap">
          <span aria-hidden="true">⚡</span>
          <span>১০-সেকেন্ড শর্টকাট</span>
        </span>
        <div className="min-w-0 text-sm sm:text-[15.5px] font-semibold text-slate-900 dark:text-amber-50 leading-relaxed [&_.katex]:text-[1.05em]">
          <MathText text={item.speedShortcut} />
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onStartPractice(item)}
          className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0 ${
            isComplete
              ? 'bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white focus-visible:outline-emerald-600'
              : 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white focus-visible:outline-indigo-600'
          }`}
          aria-label={
            isComplete
              ? `টাইপ ${toBnDigits(displayNumber)} আবার প্র্যাকটিস`
              : `টাইপ ${toBnDigits(displayNumber)} প্র্যাকটিস (৩৭.৫ সেকেন্ড)`
          }
        >
          {isComplete ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{isComplete ? 'আবার প্র্যাকটিস' : 'প্র্যাকটিস (৩৭.৫s)'}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleExpand(item.id)}
          aria-expanded={isExpanded}
          aria-controls={drawerId}
          className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 whitespace-nowrap shrink-0 ${
            isExpanded
              ? 'bg-violet-600 border-violet-600 text-white hover:bg-violet-700 dark:bg-violet-600 dark:border-violet-500 dark:hover:bg-violet-500'
              : 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-800 dark:bg-violet-950/50 dark:hover:bg-violet-950/80 dark:border-violet-800/80 dark:text-violet-200'
          }`}
        >
          <span>বিস্তারিত কীভাবে করব?</span>
          <ChevronDown
            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* 100% Self-Sufficient Accordion Drawer (4 Mandatory Sections + Written Tip) */}
      {isExpanded && (
        <div
          id={drawerId}
          data-testid={`type-drawer-${item.id}`}
          className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-5"
        >
          {/* Section 1: When to apply + Symbols & Units */}
          <section className="space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Compass className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span>কখন বসাবে + প্রতীক ও একক</span>
            </h3>
            <ul className="space-y-1.5 pl-6 list-disc text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
              {item.whenAndUnits.map((line, i) => (
                <li key={i}>
                  <MathText text={line} />
                </li>
              ))}
            </ul>
          </section>

          {/* Section 2: Basic Derivation / Intuition */}
          <section className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
              <span>মূল বেসিক — সূত্রটি কীভাবে এলো?</span>
            </h3>
            <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
              <MathText text={item.basicDerivation} />
            </p>
          </section>

          {/* Section 3: Step-by-Step Solved Real JnU & Agri GST Examples */}
          <section className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
              <span>ধাপে ধাপে পূর্ণাঙ্গ সমাধান (আসল জবি ও কৃষি প্রশ্ন)</span>
            </h3>

            <div className="space-y-3.5">
              {item.solvedExamples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3"
                >
                  <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                    {ex.source}
                  </div>
                  <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    <MathText text={ex.problem} />
                  </p>
                  <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {ex.steps.map((st, sIdx) => (
                      <li key={sIdx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                        <span className="font-semibold text-slate-900 dark:text-slate-200 shrink-0">
                          <MathText text={st.label} />:
                        </span>
                        <span>
                          <MathText text={st.content} />
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    চূড়ান্ত উত্তর: <MathText text={ex.answer} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Dual-Exam Trap (Crimson Callout Box — Clean All-Around Border) */}
          <section
            aria-label="জবি ও কৃষি ফাঁদ"
            className="rounded-xl bg-rose-50/90 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/70 p-4 space-y-1.5"
          >
            <h3 className="flex items-center gap-2 text-sm font-bold text-rose-800 dark:text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>জবি ও কৃষি ফাঁদ — সতর্ক থাকো</span>
            </h3>
            <p className="text-sm sm:text-[15px] text-rose-950 dark:text-rose-100/90 leading-relaxed">
              <MathText text={item.jnuTrap} />
            </p>
          </section>

          {/* Optional Section 5: JnU Written Exam Tips */}
          {item.writtenTip && (
            <section
              aria-label="জবি লিখিত টিপস"
              className="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-900/70 p-4 space-y-1.5"
            >
              <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-900 dark:text-indigo-300">
                <span aria-hidden="true">✍️</span>
                <span>জবি লিখিত টিপস</span>
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-800 dark:text-indigo-100/90 leading-relaxed">
                <MathText text={item.writtenTip} />
              </p>
            </section>
          )}
        </div>
      )}
    </article>
  );
};
