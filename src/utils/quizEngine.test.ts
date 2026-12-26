import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_TYPES, CHAPTERS, getTypeDisplayNumber, TYPES_BY_CHAPTER } from '../data/index';
import {
  buildMockTest,
  evaluateMockTest,
  formatMockClockBengali,
  formatScoreBengali,
  MOCK_QUESTION_COUNT,
} from './mockTest';
import {
  advanceQueue,
  createMasteryQueue,
  getCurrentQueueQuestion,
  recordQueueAnswer,
  shuffleQuestionOptions,
  undoQueueAnswer,
} from './masteryQueue';
import {
  ALL_GENERATORS,
  createSessionTracker,
  generateNextQuestion,
  getTotalUniqueQuestionCount,
  getUniqueDeckForType,
  MAX_RECENT_Q,
  uniqueOpts,
} from './quizEngine';
import {
  addMasteredSignature,
  getTypeCompletionStats,
  MASTERY_KEY,
  MAX_MISTAKES,
  MISTAKES_KEY,
  parseProgressBackup,
  removeMistakeBySignature,
  resetTypeMasterySignatures,
  rollbackMasteryAnswer,
  serializeProgressBackup,
  upsertMistake,
} from './storage';
import {
  formatTimerBengali,
  getTimerBreakdown,
  getTimerResultMessage,
  QUIZ_TIME_LIMIT,
} from './timerHelpers';

function makeSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test('Dataset contains 16 chapters (88 master types: [5,6,6,6,5,6,5,6,5,5,6,5,6,5,6,5]) and preserved storage keys', () => {
  assert.equal(MASTERY_KEY, 'jnu_physics_part2_v1');
  assert.equal(MISTAKES_KEY, 'jnu_physics_part2_v1_mistakes');
  assert.equal(CHAPTERS.length, 16);
  assert.equal(ALL_TYPES.length, 88);

  const chapterIds = CHAPTERS.map((c) => c.id);
  assert.deepEqual(chapterIds, [
    'magnetism',
    'periodic_motion',
    'ideal_gas',
    'matter_properties',
    'physical_optics',
    'semiconductor',
    'vector',
    'newtonian_mechanics',
    'work_energy_power',
    'thermodynamics',
    'current_electricity',
    'gravitation',
    'geometric_optics',
    'static_electricity',
    'nuclear_physics',
    'modern_physics',
  ]);

  const counts = CHAPTERS.map((ch) => TYPES_BY_CHAPTER[ch.id].length);
  assert.deepEqual(counts, [5, 6, 6, 6, 5, 6, 5, 6, 5, 5, 6, 5, 6, 5, 6, 5]);

  const ids = ALL_TYPES.map((t) => t.id).sort((a, b) => a - b);
  assert.deepEqual(
    ids,
    Array.from({ length: 88 }, (_, i) => i + 1)
  );

  for (const item of ALL_TYPES) {
    assert.ok(['both', 'jnu', 'agri'].includes(item.examFocus), `Type #${item.id} invalid examFocus`);
    assert.ok(item.speedShortcut.length > 10, `Type #${item.id} needs speedShortcut`);
    assert.ok(item.formulas.length >= 2, `Type #${item.id} needs >= 2 formula cards`);
    assert.ok(item.whenAndUnits.length >= 2, `Type #${item.id} needs whenAndUnits`);
    assert.ok(item.basicDerivation.length > 30, `Type #${item.id} needs basicDerivation`);
    assert.ok(item.solvedExamples.length >= 1, `Type #${item.id} needs solvedExamples`);
    assert.ok(item.jnuTrap.length > 20, `Type #${item.id} needs jnuTrap`);
  }
});

test('JnU + Agri GST fidelity: Written tips, Types #31-#34 Agri GST focus, Geo-magnetism, Hex, 31.4=10pi, SiAs vs As', () => {
  // Written tips preserved on Hysteresis (#2) and y = 20 sin(10t - pi/6) (#7)
  const hyst = ALL_TYPES.find((t) => t.id === 2)!;
  assert.ok(hyst.writtenTip && hyst.writtenTip.includes('24-25'), 'Type #2 must include JnU Written tip');

  const shmEq = ALL_TYPES.find((t) => t.id === 7)!;
  assert.ok(shmEq.writtenTip && shmEq.writtenTip.includes('20'), 'Type #7 must include y = 20 sin(10t - pi/6) Written tip');

  // New Types #31-#34 exist in the right chapters with Agri GST focus
  for (const [id, ch] of [
    [31, 'periodic_motion'],
    [32, 'ideal_gas'],
    [33, 'matter_properties'],
    [34, 'semiconductor'],
  ] as const) {
    const t = ALL_TYPES.find((item) => item.id === id)!;
    assert.equal(t.chapterId, ch);
    assert.equal(t.examFocus, 'agri');
  }

  // Geo-magnetism (#3) must generate both B cos delta, B sin delta, and Agri GST 25-26 26/30->30 deg
  const geoPrompts = new Set<string>();
  const rng = makeSeededRng(101);
  for (let i = 0; i < 80; i++) {
    geoPrompts.add(ALL_GENERATORS[3][0].generate(rng).prompt);
  }
  const geoJoined = [...geoPrompts].join(' ');
  assert.ok(geoJoined.includes('উলম্ব উপাংশ'), 'Geo-magnetism MCQs must include vertical component');
  assert.ok(geoJoined.includes('অনুভূমিক উপাংশ'), 'Geo-magnetism MCQs must include horizontal component');
  assert.ok(geoJoined.includes('AGRI GST 25-26'), 'Geo-magnetism MCQs must include AGRI GST 25-26');

  // Type #26 SiAs vs As trap & Boron p-type
  const semi26f1 = new Set<string>();
  const semi26f2 = new Set<string>();
  for (let i = 0; i < 80; i++) {
    semi26f1.add(ALL_GENERATORS[26][0].generate(rng).prompt);
    semi26f2.add(ALL_GENERATORS[26][1].generate(rng).prompt);
  }
  assert.ok([...semi26f1].join(' ').includes('24-25 S3'));
  assert.ok([...semi26f2].join(' ').includes('AGRI GST 19-20'));
});

test('Batch-2 fidelity: authentic JnU A & AGRI GST questions exist across Chapters 7-11 (#35-#61)', () => {
  const mustHavePrompts: Array<[number, string, string]> = [
    [35, 'JnU A 25-26', '35-f1-r-dot-rhat-jnu25'],
    [35, 'JnU A 24-25', '35-f2-cross-i-ij-jnu24'],
    [51, 'AGRI GST 24-25', '51-f1-f-eq-3c-agri24'],
    [56, 'AGRI GST 24-25', '56-f1-same-R-L1-2-agri24'],
    [57, 'AGRI GST 24-25', '57-f1-internal-r-agri24'],
    [58, 'JnU A 25-26', '58-f1-red-red-brown-jnu25'],
    [59, 'AGRI GST 21-22', '59-f1-iron-1200W-30min-agri21'],
  ];

  for (const [typeId, tag, sig] of mustHavePrompts) {
    const deck = getUniqueDeckForType(typeId);
    const match = deck.find((q) => q.signature === sig);
    assert.ok(match, `Type #${typeId} missing authentic question ${sig}`);
    assert.ok(match.prompt.includes(tag), `Type #${typeId} (${sig}) prompt missing exam tag ${tag}`);
  }

  // Verify every new chapter (Ch 7-11) has rich decks and authentic exam coverage
  for (const chId of ['vector', 'newtonian_mechanics', 'work_energy_power', 'thermodynamics', 'current_electricity'] as const) {
    const chTypes = TYPES_BY_CHAPTER[chId];
    const chPrompts = chTypes.flatMap((t) => getUniqueDeckForType(t.id).map((q) => q.prompt)).join(' ');
    assert.ok(
      chPrompts.includes('JnU') || chPrompts.includes('AGRI GST'),
      `Chapter ${chId} should include authentic JnU A / AGRI GST tagged questions`
    );
  }
});

test('Batch-3 fidelity: authentic JU A, JnU A & AGRI GST questions exist across Chapters 12-16 (#62-#88)', () => {
  const mustHavePrompts: Array<[number, string, string]> = [
    [62, 'JU A 25-26', '62-f1-h-g64-44800km-ju25'],
    [62, 'AGRI GST 25-26', '62-f1-h-25pct-6400km-agri25'],
    [64, 'AGRI GST 25-26', '64-f1-height-R-7R-ratio-1-8-agri25'],
    [67, 'JU A 25-26', '67-f1-power-minus4D-concave-ju25'],
    [68, 'AGRI GST 25-26', '68-f1-plus4D-half-image-0p75m-agri25'],
    [73, 'JU A 25-26', '73-f1-coulomb-400N-2r-100N-ju25'],
    [75, 'JnU A 25-26', '75-f2-high-freq-capacitor-short-jnu25'],
    [77, 'JnU A 25-26', '77-f1-flux-4e-3C-4p5e8-jnu25'],
    [78, 'JU A 24-25', '78-f1-half-life-6p93e9-mean-1e10-ju24'],
    [80, 'AGRI GST 25-26', '80-f1-1amu-in-gram-1p66e-24-agri25'],
    [82, 'JnU A 24-25', '82-f1-1-curie-3p7e10-Bq-jnu24'],
    [84, 'JU A 25-26', '84-f1-length-10m-0p8c-6m-ju25'],
    [87, 'JU A 25-26', '87-f1-compton-ratio-neutron-electron-x-by-y-ju25'],
  ];

  for (const [typeId, tag, sig] of mustHavePrompts) {
    const deck = getUniqueDeckForType(typeId);
    const match = deck.find((q) => q.signature === sig);
    assert.ok(match, `Type #${typeId} missing authentic question ${sig}`);
    assert.ok(match.prompt.includes(tag), `Type #${typeId} (${sig}) prompt missing exam tag ${tag}`);
  }
});

test('every one of the 88 master types has >= 10 unique MCQs (>= 880 total) with 4 unique options and 6-Q anti-repeat', () => {
  assert.equal(MAX_RECENT_Q, 6);
  const rng = makeSeededRng(2026);
  let totalUniqueCount = 0;

  for (const item of ALL_TYPES) {
    const gens = ALL_GENERATORS[item.id];
    assert.ok(gens && gens.length >= 2, `Type #${item.id} must have >= 2 sub-formula generators`);

    const seenSigs = new Set<string>();
    for (const g of gens) {
      for (let i = 0; i < 80; i++) {
        const raw = g.generate(rng);
        seenSigs.add(raw.signature);
      }
    }
    assert.ok(
      seenSigs.size >= 10,
      `Type #${item.id} (${item.title}) must have >= 10 unique MCQs, got ${seenSigs.size}`
    );
    totalUniqueCount += seenSigs.size;

    const tracker = createSessionTracker();
    const recentWindow: string[] = [];
    for (let step = 0; step < 12; step++) {
      const q = generateNextQuestion(item.id, tracker, rng);
      assert.equal(q.formulaIndex, step % gens.length, `Type #${item.id} round-robin mismatch`);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options.map((o) => o.trim())).size, 4, `Type #${item.id} duplicate options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
      assert.ok(!recentWindow.includes(q.signature), `Type #${item.id} repeated ${q.signature} within 6-Q buffer`);
      recentWindow.push(q.signature);
      if (recentWindow.length > MAX_RECENT_Q) recentWindow.shift();
    }
  }

  assert.ok(totalUniqueCount >= 880, `Expected >= 880 unique MCQs, got ${totalUniqueCount}`);
});

test('Mistake Notebook pure storage helpers upsert, deduplicate, cap at MAX_MISTAKES, and remove by signature', () => {
  const rng = makeSeededRng(7);
  const tracker = createSessionTracker();
  let list: ReturnType<typeof upsertMistake> = [];

  for (let i = 0; i < MAX_MISTAKES + 5; i++) {
    const typeId = (i % 34) + 1;
    const q = generateNextQuestion(typeId, tracker, rng);
    list = upsertMistake(list, {
      signature: `test-sig-${i}`,
      typeId,
      question: { ...q, signature: `test-sig-${i}` },
      selectedIndex: (q.correctIndex + 1) % 4,
      recordedAt: 1000 + i,
    });
  }
  assert.equal(list.length, MAX_MISTAKES);
  assert.equal(list[0].signature, `test-sig-${MAX_MISTAKES + 4}`);

  // Re-upserting an existing signature moves it to front without duplicating
  const existing = list[5];
  const deduped = upsertMistake(list, { ...existing, recordedAt: 99999 });
  assert.equal(deduped.length, MAX_MISTAKES);
  assert.equal(deduped[0].signature, existing.signature);

  // Removing by signature decreases length by 1
  const removed = removeMistakeBySignature(deduped, existing.signature);
  assert.equal(removed.length, MAX_MISTAKES - 1);
  assert.ok(!removed.some((m) => m.signature === existing.signature));
});

test('Mock Test builds 15 balanced unique MCQs across 15 distinct chapters and computes +1 / -0.25 / 0 net score accurately', () => {
  const rng = makeSeededRng(2025);
  const mockQs = buildMockTest('all', rng);
  assert.equal(mockQs.length, MOCK_QUESTION_COUNT);

  // All 15 signatures unique
  const sigs = new Set(mockQs.map((q) => q.question.signature));
  assert.equal(sigs.size, MOCK_QUESTION_COUNT);

  // Balanced across 15 of the 16 chapters (1 question per selected chapter)
  const perChapter = new Map<string, number>();
  for (const q of mockQs) {
    perChapter.set(q.chapterId, (perChapter.get(q.chapterId) ?? 0) + 1);
  }
  assert.equal(perChapter.size, 15);
  for (const count of perChapter.values()) {
    assert.equal(count, 1, `Expected 1 Q per picked chapter, got ${count}`);
  }

  // Answer 10 right, 3 wrong, 2 skipped => netScore = 10 - 0.75 = 9.25
  const answers: Record<number, number> = {};
  for (let i = 0; i < 10; i++) {
    answers[i] = mockQs[i].question.correctIndex;
  }
  for (let i = 10; i < 13; i++) {
    answers[i] = (mockQs[i].question.correctIndex + 1) % 4;
  }
  const ev = evaluateMockTest(mockQs, answers);
  assert.equal(ev.correctCount, 10);
  assert.equal(ev.wrongCount, 3);
  assert.equal(ev.skippedCount, 2);
  assert.equal(ev.negativePenalty, 0.75);
  assert.equal(ev.netScore, 9.25);
  assert.equal(ev.chapterSummaries.length, 15);
  assert.ok(ev.weakTypeIds.length >= 1);
  assert.equal(formatMockClockBengali(660), '১১:০০');
  assert.equal(formatScoreBengali(9.25), '৯.২৫');
  assert.equal(formatScoreBengali(-0.75), '−০.৭৫');
});

test('uniqueOpts deduplicates distractors and always returns 4 distinct options', () => {
  const rng = makeSeededRng(42);
  const res = uniqueOpts('$25\\,\\mu\\text{T}$', ['$25\\,\\mu\\text{T}$', '$43.3\\,\\mu\\text{T}$', '$50\\,\\mu\\text{T}$', '$100\\,\\mu\\text{T}$'], rng);
  assert.equal(res.options.length, 4);
  assert.equal(new Set(res.options).size, 4);
  assert.equal(res.options[res.correctIndex], '$25\\,\\mu\\text{T}$');
});

test('timer helpers enforce 37.5s normal limit and count extra time cleanly beyond 37.5s', () => {
  assert.equal(QUIZ_TIME_LIMIT, 37.5);

  assert.equal(formatTimerBengali(37.5), '৩৭.৫ সে.');
  assert.equal(formatTimerBengali(37), '৩৭.০ সে.');
  assert.equal(formatTimerBengali(5.5), '৫.৫ সে.');
  assert.equal(formatTimerBengali(0), '০.০ সে.');
  assert.equal(formatTimerBengali(-0.5), 'অতিরিক্ত +০.৫ সে.');
  assert.equal(formatTimerBengali(-7), 'অতিরিক্ত +৭.০ সে.');
  assert.equal(formatTimerBengali(-12.5), 'অতিরিক্ত +১২.৫ সে.');

  // Breakdown at start, middle, exact boundary, and extra time
  assert.deepEqual(getTimerBreakdown(0), {
    normalLeft: 37.5,
    extraElapsed: 0,
    isOvertime: false,
    progressPercent: 100,
  });
  assert.deepEqual(getTimerBreakdown(37.5), {
    normalLeft: 0,
    extraElapsed: 0,
    isOvertime: false,
    progressPercent: 0,
  });
  assert.deepEqual(getTimerBreakdown(38), {
    normalLeft: 0,
    extraElapsed: 0.5,
    isOvertime: true,
    progressPercent: 100,
  });
  assert.deepEqual(getTimerBreakdown(42.5), {
    normalLeft: 0,
    extraElapsed: 5,
    isOvertime: true,
    progressPercent: 100,
  });

  // Result messages accurately split normal vs extra time
  assert.equal(
    getTimerResultMessage(true, 18),
    'সঠিক উত্তর! মোট ১৮ সেকেন্ডে সমাধান (৩৭.৫s-এর ভেতরেই!)'
  );
  assert.equal(
    getTimerResultMessage(true, 37.5),
    'সঠিক উত্তর! মোট ৩৭.৫ সেকেন্ডে সমাধান (৩৭.৫s-এর ভেতরেই!)'
  );
  assert.equal(
    getTimerResultMessage(true, 40),
    'সঠিক উত্তর! তবে নির্ধারিত ৩৭.৫s + অতিরিক্ত ২.৫ সে. লেগেছে (মোট ৪০ সেকেন্ড)'
  );
  assert.equal(
    getTimerResultMessage(false, 41.5),
    'ভুল উত্তর! নির্ধারিত ৩৭.৫s + অতিরিক্ত ৪ সে. লেগেছে (মোট ৪১.৫ সেকেন্ড)'
  );
});

test('getUniqueDeckForType returns deterministic, deduplicated, interleaved finite decks for all 61 types', () => {
  let grandTotal = 0;
  for (const item of ALL_TYPES) {
    const deckA = getUniqueDeckForType(item.id);
    const deckB = getUniqueDeckForType(item.id);

    assert.deepEqual(
      deckA.map((q) => q.signature),
      deckB.map((q) => q.signature),
      `Type #${item.id} deck must be deterministic`
    );
    assert.ok(deckA.length >= 10 && deckA.length <= 16, `Type #${item.id} deck size ${deckA.length}`);
    assert.equal(
      new Set(deckA.map((q) => q.signature)).size,
      deckA.length,
      `Type #${item.id} deck contains duplicate signatures`
    );
    // First two questions should interleave across sub-formulas 0 and 1
    assert.equal(deckA[0].formulaIndex, 0);
    assert.equal(deckA[1].formulaIndex, 1);

    for (const q of deckA) {
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options.map((o) => o.trim())).size, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
    }
    grandTotal += deckA.length;
  }
  assert.equal(getTotalUniqueQuestionCount(ALL_TYPES.map((t) => t.id)), grandTotal);
  assert.ok(grandTotal >= 880, `Expected >= 880 unique questions across 88 types, got ${grandTotal}`);
});

test('Finite Mastery Queue runs unique pass -> shuffled mistake retry rounds -> 100% complete', () => {
  const rng = makeSeededRng(1337);
  const fullDeck = getUniqueDeckForType(1).slice(0, 4);

  // Already mastered the first question => Round 1 starts with remaining 3
  let state = createMasteryQueue(1, [fullDeck[0].signature], fullDeck, rng);
  assert.equal(state.phase, 'unique');
  assert.equal(state.roundNumber, 1);
  assert.equal(state.totalUnique, 4);
  assert.equal(state.queue.length, 3);
  assert.equal(state.initialPendingCount, 3);

  const q1 = getCurrentQueueQuestion(state)!;
  // Q1: correct on first try
  state = recordQueueAnswer(state, true, 12);
  state = advanceQueue(state, rng);
  assert.equal(state.phase, 'unique');
  assert.equal(state.cursor, 1);

  const q2 = getCurrentQueueQuestion(state)!;
  // Q2: wrong in Round 1
  state = recordQueueAnswer(state, false, 20);
  state = advanceQueue(state, rng);
  assert.equal(state.phase, 'unique');
  assert.equal(state.cursor, 2);

  const q3 = getCurrentQueueQuestion(state)!;
  // Q3: skipped without answering => must enter wrongQueue and cannot bypass mastery!
  state = advanceQueue(state, rng);

  // Round 2 starts with ONLY [q2, q3] shuffled
  assert.equal(state.phase, 'retry');
  assert.equal(state.roundNumber, 2);
  assert.equal(state.retryRounds, 1);
  assert.equal(state.queue.length, 2);
  assert.ok(state.roundNotice && state.roundNotice.includes('২টি'));
  assert.deepEqual(
    new Set(state.queue.map((q) => q.signature)),
    new Set([q2.signature, q3.signature])
  );
  assert.equal(state.firstTryCorrect, 1);

  // Verify option shuffling keeps correct answer text intact
  const shuffled = shuffleQuestionOptions(q2, rng);
  assert.equal(shuffled.signature, q2.signature);
  assert.equal(shuffled.options[shuffled.correctIndex], q2.options[q2.correctIndex]);

  // Round 2: get first right, second wrong => Round 3 with 1 question
  state = recordQueueAnswer(state, true, 10);
  state = advanceQueue(state, rng);
  assert.equal(state.phase, 'retry');
  assert.equal(state.cursor, 1);

  state = recordQueueAnswer(state, false, 15);
  state = advanceQueue(state, rng);
  assert.equal(state.phase, 'retry');
  assert.equal(state.roundNumber, 3);
  assert.equal(state.retryRounds, 2);
  assert.equal(state.queue.length, 1);

  // Round 3: get last right => 100% complete!
  state = recordQueueAnswer(state, true, 8);
  state = advanceQueue(state, rng);
  assert.equal(state.phase, 'complete');
  assert.equal(getCurrentQueueQuestion(state), null);
  assert.equal(state.firstTryCorrect, 1);
  assert.equal(state.retryRounds, 2);
  assert.equal(state.totalElapsedSeconds, 65);
  assert.notEqual(q1.signature, q2.signature);

  // Re-practice on 100% mastered type loads full shuffled unique deck
  const rePractice = createMasteryQueue(
    1,
    fullDeck.map((q) => q.signature),
    fullDeck,
    rng
  );
  assert.equal(rePractice.phase, 'unique');
  assert.equal(rePractice.queue.length, fullDeck.length);
});

test('storage masteredSignatures helpers add uniquely, compute stats, and reset single type cleanly', () => {
  let m1 = addMasteredSignature(undefined, 'sig-a', false);
  assert.equal(m1.correct, 0);
  assert.equal(m1.total, 1);
  assert.deepEqual(m1.masteredSignatures, []);

  m1 = addMasteredSignature(m1, 'sig-a', true);
  m1 = addMasteredSignature(m1, 'sig-a', true); // duplicate should not increase mastered count
  m1 = addMasteredSignature(m1, 'sig-b', true);
  assert.equal(m1.correct, 3);
  assert.equal(m1.total, 4);
  assert.deepEqual(m1.masteredSignatures, ['sig-a', 'sig-b']);

  assert.deepEqual(getTypeCompletionStats(m1, 4), {
    masteredCount: 2,
    uniqueTotal: 4,
    percent: 50,
    isComplete: false,
  });
  assert.deepEqual(getTypeCompletionStats(m1, 2), {
    masteredCount: 2,
    uniqueTotal: 2,
    percent: 100,
    isComplete: true,
  });

  const map = {
    1: m1,
    2: { correct: 1, total: 1, masteredSignatures: ['other-sig'] },
  };
  const reset = resetTypeMasterySignatures(map, 1);
  assert.deepEqual(reset[1].masteredSignatures, []);
  assert.equal(reset[1].total, 4);
  assert.deepEqual(reset[2].masteredSignatures, ['other-sig']);
});

test('undoQueueAnswer and rollbackMasteryAnswer revert misclicks safely without negative counts', () => {
  const rng = makeSeededRng(42);
  const deck = getUniqueDeckForType(2).slice(0, 3);
  let qState = createMasteryQueue(2, [], deck, rng);
  const firstQ = getCurrentQueueQuestion(qState)!;

  // 1) Wrong misclick -> undo removes it from wrongQueue and resets elapsed/currentAnsweredCorrect
  qState = recordQueueAnswer(qState, false, 14.5);
  assert.equal(qState.wrongQueue.length, 1);
  assert.equal(qState.totalElapsedSeconds, 14.5);
  qState = undoQueueAnswer(qState, {
    signature: firstQ.signature,
    wasCorrect: false,
    addedToWrongQueue: true,
    elapsedSeconds: 14.5,
  });
  assert.equal(qState.wrongQueue.length, 0);
  assert.equal(qState.totalElapsedSeconds, 0);
  assert.equal(qState.currentAnsweredCorrect, null);

  // 2) Correct misclick -> undo decrements firstTryCorrect and elapsed time
  qState = recordQueueAnswer(qState, true, 9.0);
  assert.equal(qState.firstTryCorrect, 1);
  qState = undoQueueAnswer(qState, {
    signature: firstQ.signature,
    wasCorrect: true,
    addedToWrongQueue: false,
    elapsedSeconds: 9.0,
  });
  assert.equal(qState.firstTryCorrect, 0);
  assert.equal(qState.totalElapsedSeconds, 0);
  assert.equal(qState.currentAnsweredCorrect, null);

  // 3) Mastery rollback removes only newly-added signature and never goes negative
  const emptyRollback = rollbackMasteryAnswer(undefined, 'sig-x', true, false);
  assert.deepEqual(emptyRollback, { correct: 0, total: 0, masteredSignatures: [] });

  let m = addMasteredSignature(undefined, 'sig-new', true);
  m = rollbackMasteryAnswer(m, 'sig-new', true, false);
  assert.deepEqual(m, { correct: 0, total: 0, masteredSignatures: [] });

  // Previously mastered signature stays intact when undoing a repeat correct click
  m = addMasteredSignature(undefined, 'sig-old', true);
  m = addMasteredSignature(m, 'sig-old', true);
  m = rollbackMasteryAnswer(m, 'sig-old', true, true);
  assert.deepEqual(m, { correct: 1, total: 1, masteredSignatures: ['sig-old'] });

  // Undoing a wrong click decrements total only, leaving correct and masteredSignatures untouched
  m = addMasteredSignature(m, 'sig-wrong', false);
  m = rollbackMasteryAnswer(m, 'sig-wrong', false, false);
  assert.deepEqual(m, { correct: 1, total: 1, masteredSignatures: ['sig-old'] });
});

test('getTypeDisplayNumber returns sequential 1-based numbers per chapter without changing internal IDs', () => {
  for (const ch of CHAPTERS) {
    const list = TYPES_BY_CHAPTER[ch.id];
    const displayNums = list.map((item) => getTypeDisplayNumber(item.id));
    const expected = list.map((_, idx) => idx + 1);
    assert.deepEqual(displayNums, expected, `Chapter ${ch.id} should display 1..${list.length}`);
  }
  assert.equal(getTypeDisplayNumber(31), 6);
  assert.equal(getTypeDisplayNumber(32), 6);
  assert.equal(getTypeDisplayNumber(33), 6);
  assert.equal(getTypeDisplayNumber(34), 6);
  assert.equal(getTypeDisplayNumber(6), 1);
});

test('all 61 types have exact per-question explanations with zero unescaped control chars and no shared generic catch-all', () => {
  const controlCharRe = /[\t\f\b\r]/;
  const checkStr = (val: string, label: string) => {
    assert.ok(!controlCharRe.test(val), `Control character (unescaped LaTeX?) found in ${label}: ${JSON.stringify(val)}`);
  };

  // Check TypeCard data fields for unescaped LaTeX control chars
  for (const item of ALL_TYPES) {
    checkStr(item.title, `TypeCard #${item.id}.title`);
    checkStr(item.speedShortcut, `TypeCard #${item.id}.speedShortcut`);
    checkStr(item.basicDerivation, `TypeCard #${item.id}.basicDerivation`);
    checkStr(item.jnuTrap, `TypeCard #${item.id}.jnuTrap`);
    for (const u of item.whenAndUnits) checkStr(u, `TypeCard #${item.id}.whenAndUnits`);
    for (const f of item.formulas) {
      checkStr(f.label, `TypeCard #${item.id}.formula(${f.id}).label`);
      checkStr(f.latex, `TypeCard #${item.id}.formula(${f.id}).latex`);
      if (f.note) checkStr(f.note, `TypeCard #${item.id}.formula(${f.id}).note`);
    }
  }

  const bySig = new Map<string, ReturnType<typeof getUniqueDeckForType>[number]>();

  for (const item of ALL_TYPES) {
    const deck = getUniqueDeckForType(item.id);
    const byFormula = new Map<number, Set<string>>();

    for (const q of deck) {
      bySig.set(q.signature, q);
      assert.ok(q.explanation.formulaUsed.trim().length > 0, `${q.signature} missing formulaUsed`);
      assert.ok(q.explanation.whyThisValue.trim().length > 0, `${q.signature} missing whyThisValue`);
      assert.ok(q.explanation.steps.length >= 1, `${q.signature} missing steps`);

      checkStr(q.prompt, `${q.signature}.prompt`);
      q.options.forEach((o, i) => checkStr(o, `${q.signature}.options[${i}]`));
      checkStr(q.explanation.formulaUsed, `${q.signature}.formulaUsed`);
      checkStr(q.explanation.whyThisValue, `${q.signature}.whyThisValue`);
      q.explanation.steps.forEach((s, i) => checkStr(s, `${q.signature}.steps[${i}]`));

      const combo = `${q.explanation.formulaUsed}|||${q.explanation.whyThisValue}`;
      if (!byFormula.has(q.formulaIndex)) byFormula.set(q.formulaIndex, new Set());
      byFormula.get(q.formulaIndex)!.add(combo);
    }

    // No sub-formula bucket with >1 question may share a single identical formulaUsed+whyThisValue
    for (const [fIdx, combos] of byFormula.entries()) {
      const bucketSize = deck.filter((q) => q.formulaIndex === fIdx).length;
      if (bucketSize > 1) {
        assert.ok(
          combos.size > 1,
          `Type #${item.id} formulaIndex=${fIdx} (${bucketSize} Qs) shares a single generic formulaUsed+whyThisValue!`
        );
      }
    }
  }

  // Targeted regression checks for previously mismatched questions
  const q9 = bySig.get('9-f1-phase-x-v');
  assert.ok(q9, 'Missing 9-f1-phase-x-v');
  assert.ok(
    q9.explanation.formulaUsed.includes('\\sin') &&
      q9.explanation.formulaUsed.includes('\\cos') &&
      q9.explanation.formulaUsed.includes('\\pi}{2}'),
    `9-f1-phase-x-v formulaUsed mismatch: ${q9.explanation.formulaUsed}`
  );
  assert.ok(!q9.explanation.formulaUsed.includes('d^2x/dt^2'), '9-f1-phase-x-v must not use differential eq');
  assert.ok(!q9.explanation.whyThisValue.includes('ত্বরণ-সরণের দশা পার্থক্য'), '9-f1-phase-x-v must not discuss a-x phase');

  const q28Hex = bySig.get('28-f1-hex-99-agri21');
  assert.ok(q28Hex, 'Missing 28-f1-hex-99-agri21');
  assert.ok(q28Hex.explanation.formulaUsed.includes('হেক্সাডেসিমেল'), 'hex-99-agri21 must use hex formula');
  assert.ok(!q28Hex.explanation.formulaUsed.includes('16, 8, 4, 2, 1'), 'hex-99-agri21 must not use binary positional formula');
  assert.ok(!q28Hex.explanation.whyThisValue.includes('ডানদিকের শেষ বিট'), 'hex-99-agri21 must not use binary odd-bit rule');

  const q28Hex9f = bySig.get('28-f1-hex-9f-next');
  assert.ok(q28Hex9f, 'Missing 28-f1-hex-9f-next');
  assert.ok(!q28Hex9f.explanation.formulaUsed.includes('16, 8, 4, 2, 1'));

  const q28Oct = bySig.get('28-f1-oct-77-next');
  assert.ok(q28Oct, 'Missing 28-f1-oct-77-next');
  assert.ok(q28Oct.explanation.formulaUsed.includes('অক্টাল'));

  const q4 = bySig.get('4-f1-ind-energy');
  assert.ok(q4, 'Missing 4-f1-ind-energy');
  assert.ok(q4.explanation.formulaUsed.includes('LI^2'), '4-f1-ind-energy must mention LI^2');
  assert.ok(!q4.explanation.whyThisValue.includes('সময়ের একক'), '4-f1-ind-energy must not mention time unit');

  const q20 = bySig.get('20-f1-reynolds-turbulent');
  assert.ok(q20, 'Missing 20-f1-reynolds-turbulent');
  assert.ok(q20.explanation.formulaUsed.includes('R_e'), '20-f1-reynolds-turbulent must mention R_e');
  assert.ok(!q20.explanation.formulaUsed.includes('6\\pi\\eta r v'), '20-f1-reynolds-turbulent must not use Stokes formula');

  const q25 = bySig.get('25-f1-single-slit-min');
  assert.ok(q25, 'Missing 25-f1-single-slit-min');
  assert.ok(q25.explanation.formulaUsed.includes('a\\sin\\theta = n\\lambda'), 'single-slit-min must use a sin theta = n lambda');

  const q34 = bySig.get('34-f2-gain-unit');
  assert.ok(q34, 'Missing 34-f2-gain-unit');
  assert.ok(!q34.explanation.whyThisValue.includes('কিলো-ওহম'), 'gain-unit must not talk about kilo-ohm');
});

test('Type #31 mini-card 1 lists all 5 SHM graphs including T-L parabola and speedShortcut contrasts T^2-L vs T-L', () => {
  const t31 = ALL_TYPES.find((t) => t.id === 31)!;
  assert.ok(t31, 'Type #31 must exist');
  const card1 = t31.formulas.find((f) => f.id === '31-1')!;
  assert.ok(card1, 'Mini-card 31-1 must exist');
  assert.ok(card1.latex.includes('v\\text{–}x') && card1.latex.includes('উপবৃত্ত'));
  assert.ok(card1.latex.includes('a\\text{–}x') && card1.latex.includes('ঋণাত্মক সরলরেখা'));
  assert.ok(card1.latex.includes('E_k/E_p\\text{–}x') && card1.latex.includes('পরাবৃত্ত'));
  assert.ok(card1.latex.includes('T^2\\text{–}L') && card1.latex.includes('সরলরেখা'));
  assert.ok(card1.latex.includes('T\\text{–}L') && card1.latex.includes('পরাবৃত্ত (Parabola)'));
  assert.equal(card1.latex.split('\\\\[').length - 1, 4, 'Mini-card 31-1 must contain exactly 5 stacked rows');

  assert.ok(t31.speedShortcut.includes('T^2\\text{–}L') && t31.speedShortcut.includes('সরলরেখা'));
  assert.ok(t31.speedShortcut.includes('T\\text{–}L') && t31.speedShortcut.includes('পরাবৃত্ত'));

  const card3 = t31.formulas.find((f) => f.id === '31-3')!;
  assert.ok(card3.latex.split('\\\\[').length - 1 >= 3, 'Mini-card 31-3 must be stacked across 4 short lines');
});

test('serializeProgressBackup and parseProgressBackup round-trip, deduplicate, cap, and reject invalid JSON', () => {
  const sampleQ = getUniqueDeckForType(31)[0];
  const mastery = {
    31: { correct: 3, total: 4, masteredSignatures: ['sig-1', 'sig-2', 'sig-1'] },
    1: { correct: -2, total: 5, masteredSignatures: ['sig-a'] },
  };
  const mistakes = Array.from({ length: MAX_MISTAKES + 3 }, (_, idx) => ({
    signature: `m-${idx}`,
    typeId: 31,
    question: sampleQ,
    selectedIndex: 0,
    recordedAt: 1000 + idx,
  }));

  const raw = serializeProgressBackup(mastery, mistakes, '2026-12-20T00:00:00.000Z');
  const parsed = parseProgressBackup(raw);
  assert.deepEqual(parsed.mastery[31], {
    correct: 3,
    total: 4,
    masteredSignatures: ['sig-1', 'sig-2'],
  });
  assert.deepEqual(parsed.mastery[1], {
    correct: 0,
    total: 5,
    masteredSignatures: ['sig-a'],
  });
  assert.equal(parsed.masteredCount, 3);
  assert.equal(parsed.mistakeCount, MAX_MISTAKES);
  assert.equal(parsed.mistakes.length, MAX_MISTAKES);

  assert.throws(() => parseProgressBackup('not-json'));
  assert.throws(() => parseProgressBackup('[]'));
  assert.throws(() => parseProgressBackup('{"hello":"world"}'));
});


