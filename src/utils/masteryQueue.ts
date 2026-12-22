import { toBnDigits } from '../data/chapters';
import type { GeneratedQuestion } from '../types/physics';
import type { Rng } from './quizCore';
import { getUniqueDeckForType, shuffle } from './quizEngine';

export type QueuePhase = 'unique' | 'retry' | 'complete';

export interface MasteryQueueState {
  typeId: number;
  phase: QueuePhase;
  roundNumber: number;
  queue: GeneratedQuestion[];
  cursor: number;
  wrongQueue: GeneratedQuestion[];
  roundNotice: string | null;
  totalUnique: number;
  initialPendingCount: number;
  firstTryCorrect: number;
  retryRounds: number;
  totalElapsedSeconds: number;
  currentAnsweredCorrect: boolean | null;
}

/**
 * Re-orders a question's 4 options while preserving its exact signature and correct answer.
 * Used during retry rounds so students solve the physics rather than memorizing option letter positions.
 */
export function shuffleQuestionOptions(
  question: GeneratedQuestion,
  rng: Rng = Math.random
): GeneratedQuestion {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffle(indexed, rng);
  const nextCorrectIndex = shuffled.findIndex((o) => o.isCorrect);
  return {
    ...question,
    options: shuffled.map((o) => o.text),
    correctIndex: nextCorrectIndex >= 0 ? nextCorrectIndex : 0,
  };
}

/**
 * Initializes the Finite Unique-Deck Mastery Queue for a typeId:
 * - If unmastered questions remain, Round 1 contains only those unmastered unique questions.
 * - If all unique questions are already mastered (re-practice mode), Round 1 loads the full shuffled unique deck.
 */
export function createMasteryQueue(
  typeId: number,
  masteredSignatures: readonly string[],
  customDeck?: GeneratedQuestion[],
  rng: Rng = Math.random
): MasteryQueueState {
  const fullDeck = customDeck ?? getUniqueDeckForType(typeId);
  const masteredSet = new Set(masteredSignatures);
  const unmastered = fullDeck.filter((q) => !masteredSet.has(q.signature));
  const startQueue =
    unmastered.length > 0
      ? unmastered.map((q) => ({ ...q }))
      : shuffle(
          fullDeck.map((q) => shuffleQuestionOptions(q, rng)),
          rng
        );

  return {
    typeId,
    phase: startQueue.length > 0 ? 'unique' : 'complete',
    roundNumber: 1,
    queue: startQueue,
    cursor: 0,
    wrongQueue: [],
    roundNotice: null,
    totalUnique: fullDeck.length,
    initialPendingCount: startQueue.length,
    firstTryCorrect: 0,
    retryRounds: 0,
    totalElapsedSeconds: 0,
    currentAnsweredCorrect: null,
  };
}

export function getCurrentQueueQuestion(
  state: MasteryQueueState
): GeneratedQuestion | null {
  if (state.phase === 'complete') return null;
  return state.queue[state.cursor] ?? null;
}

/**
 * Records the user's answer for the current question in the queue.
 * Wrong answers are queued (deduplicated by signature) for the next shuffled retry round.
 */
export function recordQueueAnswer(
  state: MasteryQueueState,
  isCorrect: boolean,
  elapsedSeconds: number
): MasteryQueueState {
  if (state.phase === 'complete' || state.currentAnsweredCorrect !== null) {
    return state;
  }

  const currentQ = state.queue[state.cursor];
  if (!currentQ) return state;

  const safeElapsed = Math.max(0.5, Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0.5);
  const alreadyWrong = state.wrongQueue.some((q) => q.signature === currentQ.signature);
  const nextWrongQueue =
    !isCorrect && !alreadyWrong ? [...state.wrongQueue, currentQ] : state.wrongQueue;

  return {
    ...state,
    wrongQueue: nextWrongQueue,
    firstTryCorrect:
      state.phase === 'unique' && isCorrect
        ? state.firstTryCorrect + 1
        : state.firstTryCorrect,
    totalElapsedSeconds: state.totalElapsedSeconds + safeElapsed,
    currentAnsweredCorrect: isCorrect,
  };
}

export interface UndoQueueSnapshot {
  signature: string;
  wasCorrect: boolean;
  addedToWrongQueue: boolean;
  elapsedSeconds: number;
}

/**
 * Reverts the answer recorded for the current question when the user triggers Undo (misclick).
 * Safe against negative totals and only removes from wrongQueue if this click added it.
 */
export function undoQueueAnswer(
  state: MasteryQueueState,
  snapshot: UndoQueueSnapshot
): MasteryQueueState {
  if (state.phase === 'complete' || state.currentAnsweredCorrect === null) {
    return state;
  }

  const safeElapsed = Math.max(
    0.5,
    Number.isFinite(snapshot.elapsedSeconds) ? snapshot.elapsedSeconds : 0.5
  );
  const nextWrongQueue = snapshot.addedToWrongQueue
    ? state.wrongQueue.filter((q) => q.signature !== snapshot.signature)
    : state.wrongQueue;
  const nextFirstTry =
    state.phase === 'unique' && snapshot.wasCorrect
      ? Math.max(0, state.firstTryCorrect - 1)
      : state.firstTryCorrect;

  return {
    ...state,
    wrongQueue: nextWrongQueue,
    firstTryCorrect: nextFirstTry,
    totalElapsedSeconds: Math.max(0, state.totalElapsedSeconds - safeElapsed),
    currentAnsweredCorrect: null,
  };
}

/**
 * Advances to the next question in the current round.
 * - If the user skips without answering, the question is added to wrongQueue so it cannot bypass mastery.
 * - When a round finishes with wrongQueue.length > 0, shuffles wrongQueue and starts a retry round.
 * - When a round finishes with wrongQueue empty, transitions to 'complete'.
 */
export function advanceQueue(
  state: MasteryQueueState,
  rng: Rng = Math.random
): MasteryQueueState {
  if (state.phase === 'complete') return state;

  const currentQ = state.queue[state.cursor];
  let nextWrongQueue = state.wrongQueue;

  if (currentQ && state.currentAnsweredCorrect === null) {
    const alreadyQueued = nextWrongQueue.some((q) => q.signature === currentQ.signature);
    if (!alreadyQueued) {
      nextWrongQueue = [...nextWrongQueue, currentQ];
    }
  }

  const nextCursor = state.cursor + 1;
  if (nextCursor < state.queue.length) {
    return {
      ...state,
      cursor: nextCursor,
      wrongQueue: nextWrongQueue,
      roundNotice: null,
      currentAnsweredCorrect: null,
    };
  }

  // Current round finished!
  if (nextWrongQueue.length > 0) {
    const shuffledRetry = shuffle(
      nextWrongQueue.map((q) => shuffleQuestionOptions(q, rng)),
      rng
    );
    const countBn = toBnDigits(shuffledRetry.length);

    return {
      ...state,
      phase: 'retry',
      roundNumber: state.roundNumber + 1,
      queue: shuffledRetry,
      cursor: 0,
      wrongQueue: [],
      roundNotice: `রাউন্ড শেষ! ভুল করা ${countBn}টি প্রশ্ন শাফল করে আবার দেওয়া হচ্ছে — এগুলো পারলেই এই টাইপ কমপ্লিট!`,
      retryRounds: state.retryRounds + 1,
      currentAnsweredCorrect: null,
    };
  }

  return {
    ...state,
    phase: 'complete',
    queue: [],
    cursor: 0,
    wrongQueue: [],
    roundNotice: null,
    currentAnsweredCorrect: null,
  };
}
