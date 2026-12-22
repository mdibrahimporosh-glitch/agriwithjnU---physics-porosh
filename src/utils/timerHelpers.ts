import { toBnDigits } from '../data/chapters';

export const QUIZ_TIME_LIMIT = 37.5;

export interface TimerBreakdown {
  normalLeft: number;
  extraElapsed: number;
  isOvertime: boolean;
  progressPercent: number;
}

/** Round to nearest 0.5s step and avoid -0 */
export function snapHalfSecond(seconds: number): number {
  const snapped = Math.round(seconds * 2) / 2;
  return Object.is(snapped, -0) ? 0 : snapped;
}

/** Always 1 decimal place in Bengali digits for stable timer badge width (e.g. ৩৭.৫, ৩৭.০, ০.০) */
export function formatFixedHalfBn(seconds: number): string {
  const safe = Math.max(0, snapHalfSecond(seconds));
  return toBnDigits(safe.toFixed(1));
}

/** Smart Bengali number formatting: hides .0 for whole seconds (e.g. ১২, ৩৭.৫, ২.৫) */
export function formatSmartSecondsBn(seconds: number): string {
  const safe = Math.max(0, snapHalfSecond(seconds));
  const text = Number.isInteger(safe) ? String(safe) : safe.toFixed(1);
  return toBnDigits(text);
}

/** Split elapsed seconds into normal remaining time (<= 37.5s) and extra time (> 37.5s) */
export function getTimerBreakdown(
  elapsedSeconds: number,
  limit: number = QUIZ_TIME_LIMIT
): TimerBreakdown {
  const safeElapsed = Math.max(0, snapHalfSecond(elapsedSeconds));
  const isOvertime = safeElapsed > limit;
  const normalLeft = isOvertime ? 0 : Math.max(0, snapHalfSecond(limit - safeElapsed));
  const extraElapsed = isOvertime ? snapHalfSecond(safeElapsed - limit) : 0;
  const progressPercent = isOvertime
    ? 100
    : Math.max(0, Math.min(100, (normalLeft / limit) * 100));

  return { normalLeft, extraElapsed, isOvertime, progressPercent };
}

export function formatTimerBengali(secondsLeft: number): string {
  const snapped = snapHalfSecond(secondsLeft);
  if (snapped < 0) {
    return `অতিরিক্ত +${formatFixedHalfBn(Math.abs(snapped))} সে.`;
  }
  return `${formatFixedHalfBn(snapped)} সে.`;
}

export function getTimerResultMessage(
  isCorrect: boolean,
  elapsedSeconds: number
): string {
  const safeElapsed = Math.max(0.5, snapHalfSecond(elapsedSeconds));
  const { extraElapsed, isOvertime } = getTimerBreakdown(safeElapsed);
  const limitLabel = formatSmartSecondsBn(QUIZ_TIME_LIMIT);

  if (isCorrect) {
    if (!isOvertime) {
      return `সঠিক উত্তর! মোট ${formatSmartSecondsBn(safeElapsed)} সেকেন্ডে সমাধান (${limitLabel}s-এর ভেতরেই!)`;
    }
    return `সঠিক উত্তর! তবে নির্ধারিত ${limitLabel}s + অতিরিক্ত ${formatSmartSecondsBn(extraElapsed)} সে. লেগেছে (মোট ${formatSmartSecondsBn(safeElapsed)} সেকেন্ড)`;
  }

  if (!isOvertime) {
    return `ভুল উত্তর! সঠিক উত্তর নিচে চিহ্নিত করা হয়েছে (সময় লেগেছে ${formatSmartSecondsBn(safeElapsed)} সেকেন্ড)`;
  }
  return `ভুল উত্তর! নির্ধারিত ${limitLabel}s + অতিরিক্ত ${formatSmartSecondsBn(extraElapsed)} সে. লেগেছে (মোট ${formatSmartSecondsBn(safeElapsed)} সেকেন্ড)`;
}

