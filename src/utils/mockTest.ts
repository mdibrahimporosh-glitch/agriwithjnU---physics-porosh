import { CHAPTERS, TYPES_BY_CHAPTER, getTypeById, toBnDigits } from '../data/index';
import type {
  ChapterId,
  MockChapterSummary,
  MockEvaluation,
  MockQuestionItem,
  MockTestScope,
} from '../types/physics';
import { shuffle, type Rng } from './quizCore';
import { createSessionTracker, generateNextQuestion } from './quizEngine';

export const MOCK_QUESTION_COUNT = 15;
export const MOCK_DURATION_SECONDS = 11 * 60; // 11 মিনিট
export const MOCK_NEGATIVE_MARK = 0.25;

/**
 * ১৫টি ইউনিক ও ব্যালেন্সড মক টেস্ট প্রশ্ন তৈরি করে।
 * scope === 'all' হলে সবগুলো অধ্যায় জুড়ে সমানভাবে বণ্টন করে (যেমন ১১ অধ্যায়ে ৭টি থেকে ১টি + ৪টি থেকে ২টি = ১৫টি) প্রশ্ন নেয়।
 * নির্দিষ্ট chapterId দিলে ওই অধ্যায়ের সব টাইপ জুড়ে রাউন্ড-রবিন করে ১৫টি ইউনিক প্রশ্ন নেয়।
 */
export function buildMockTest(
  scope: MockTestScope,
  rng: Rng = Math.random
): MockQuestionItem[] {
  const tracker = createSessionTracker();
  const usedSignatures = new Set<string>();
  const chosenTypes: { chapterId: ChapterId; typeId: number }[] = [];

  if (scope === 'all') {
    const chapterIds = CHAPTERS.map((c) => c.id);
    if (MOCK_QUESTION_COUNT >= chapterIds.length) {
      const basePerChapter = Math.floor(MOCK_QUESTION_COUNT / chapterIds.length);
      const remainder = MOCK_QUESTION_COUNT % chapterIds.length;
      const shuffledForBonus = shuffle(chapterIds, rng);
      const bonusSet = new Set(shuffledForBonus.slice(0, remainder));

      for (const chId of chapterIds) {
        const types = shuffle(TYPES_BY_CHAPTER[chId], rng);
        const target = bonusSet.has(chId) ? basePerChapter + 1 : basePerChapter;
        for (let i = 0; i < target; i++) {
          const pickedType = types[i % types.length];
          chosenTypes.push({ chapterId: chId, typeId: pickedType.id });
        }
      }
    } else {
      const pickedChapters = shuffle(chapterIds, rng).slice(0, MOCK_QUESTION_COUNT);
      for (const chId of pickedChapters) {
        const types = shuffle(TYPES_BY_CHAPTER[chId], rng);
        chosenTypes.push({ chapterId: chId, typeId: types[0].id });
      }
    }
  } else {
    const types = shuffle(TYPES_BY_CHAPTER[scope], rng);
    for (let i = 0; i < MOCK_QUESTION_COUNT; i++) {
      const pickedType = types[i % types.length];
      chosenTypes.push({ chapterId: scope, typeId: pickedType.id });
    }
  }

  const orderedPlan = shuffle(chosenTypes, rng).slice(0, MOCK_QUESTION_COUNT);
  const questions: MockQuestionItem[] = [];

  for (let idx = 0; idx < orderedPlan.length; idx++) {
    const { chapterId, typeId } = orderedPlan[idx];
    let q = generateNextQuestion(typeId, tracker, rng);
    for (let attempt = 0; attempt < 24; attempt++) {
      if (!usedSignatures.has(q.signature)) break;
      q = generateNextQuestion(typeId, tracker, rng);
    }
    usedSignatures.add(q.signature);

    const typeMeta = getTypeById(typeId);
    questions.push({
      index: idx,
      chapterId,
      typeId,
      typeTitle: typeMeta?.title ?? `টাইপ #${typeId}`,
      question: q,
    });
  }

  return questions;
}

/**
 * +১ (সঠিক), -০.২৫ (ভুল), ০ (স্কিপ) অনুযায়ী মক টেস্ট মূল্যায়ন করে
 * এবং অধ্যায়ভিত্তিক সারাংশ ও দুর্বল টাইপের তালিকা রিটার্ন করে।
 */
export function evaluateMockTest(
  questions: MockQuestionItem[],
  answers: Record<number, number>
): MockEvaluation {
  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;

  const chapterMap = new Map<ChapterId, MockChapterSummary>();
  const wrongTypeSet = new Set<number>();
  const skippedTypeSet = new Set<number>();

  for (const item of questions) {
    let summary = chapterMap.get(item.chapterId);
    if (!summary) {
      const meta = CHAPTERS.find((c) => c.id === item.chapterId);
      summary = {
        chapterId: item.chapterId,
        chapterNameBn: meta?.nameBn ?? item.chapterId,
        total: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
        weakTypeIds: [],
      };
      chapterMap.set(item.chapterId, summary);
    }

    summary.total += 1;
    const selected = answers[item.index];

    if (selected === undefined) {
      skippedCount += 1;
      summary.skipped += 1;
      skippedTypeSet.add(item.typeId);
      if (!summary.weakTypeIds.includes(item.typeId)) {
        summary.weakTypeIds.push(item.typeId);
      }
    } else if (selected === item.question.correctIndex) {
      correctCount += 1;
      summary.correct += 1;
    } else {
      wrongCount += 1;
      summary.wrong += 1;
      wrongTypeSet.add(item.typeId);
      if (!summary.weakTypeIds.includes(item.typeId)) {
        summary.weakTypeIds.push(item.typeId);
      }
    }
  }

  const negativePenalty = Number((wrongCount * MOCK_NEGATIVE_MARK).toFixed(2));
  const netScore = Number((correctCount - negativePenalty).toFixed(2));
  const attempted = correctCount + wrongCount;
  const accuracyPct = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;

  const chapterSummaries = CHAPTERS.map((c) => chapterMap.get(c.id)).filter(
    (s): s is MockChapterSummary => s !== undefined
  );

  // ভুল করা টাইপ আগে, তারপর স্কিপ করা টাইপ
  const weakTypeIds = [
    ...Array.from(wrongTypeSet),
    ...Array.from(skippedTypeSet).filter((id) => !wrongTypeSet.has(id)),
  ];

  return {
    totalQuestions: questions.length,
    correctCount,
    wrongCount,
    skippedCount,
    negativePenalty,
    netScore,
    accuracyPct,
    chapterSummaries,
    weakTypeIds,
  };
}

export function formatMockClockBengali(secondsLeft: number): string {
  const safe = Math.max(0, Math.floor(secondsLeft));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return toBnDigits(`${mm}:${ss}`);
}

export function formatScoreBengali(score: number): string {
  const rounded = Number(score.toFixed(2));
  const str = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, '');
  return toBnDigits(str.replace('-', '−'));
}
