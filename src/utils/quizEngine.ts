import type { ChapterId, GeneratedQuestion } from '../types/physics';
import { GEN_CH1_MAGNETISM } from './generators/gen_ch1_magnetism';
import { GEN_CH2_PERIODIC_MOTION } from './generators/gen_ch2_periodic_motion';
import { GEN_CH3_IDEAL_GAS } from './generators/gen_ch3_ideal_gas';
import { GEN_CH4_MATTER } from './generators/gen_ch4_matter';
import { GEN_CH5_OPTICS } from './generators/gen_ch5_optics';
import { GEN_CH6_SEMICONDUCTOR } from './generators/gen_ch6_semiconductor';
import { GEN_CH7_VECTOR } from './generators/gen_ch7_vector';
import { GEN_CH8_NEWTONIAN } from './generators/gen_ch8_newtonian';
import { GEN_CH9_WORK_ENERGY } from './generators/gen_ch9_work_energy';
import { GEN_CH10_THERMODYNAMICS } from './generators/gen_ch10_thermodynamics';
import { GEN_CH11_CURRENT } from './generators/gen_ch11_current';
import { GEN_CH12_GRAVITATION } from './generators/gen_ch12_gravitation';
import { GEN_CH13_GEOMETRIC_OPTICS } from './generators/gen_ch13_geometric_optics';
import { GEN_CH14_STATIC_ELECTRICITY } from './generators/gen_ch14_static_electricity';
import { GEN_CH15_NUCLEAR_PHYSICS } from './generators/gen_ch15_nuclear_physics';
import { GEN_CH16_MODERN_PHYSICS } from './generators/gen_ch16_modern_physics';
import { uniqueOpts, type Rng, type SubFormulaGenerator } from './quizCore';

// প্লাগ-অ্যান্ড-প্লে জেনারেটর রেজিস্ট্রি: ভবিষ্যতে নতুন অধ্যায় যোগ করতে শুধু এখানে এন্ট্রি যুক্ত করলেই হবে
export const CHAPTER_GENERATOR_REGISTRY: Record<
  ChapterId,
  Record<number, SubFormulaGenerator[]>
> = {
  magnetism: GEN_CH1_MAGNETISM,
  periodic_motion: GEN_CH2_PERIODIC_MOTION,
  ideal_gas: GEN_CH3_IDEAL_GAS,
  matter_properties: GEN_CH4_MATTER,
  physical_optics: GEN_CH5_OPTICS,
  semiconductor: GEN_CH6_SEMICONDUCTOR,
  vector: GEN_CH7_VECTOR,
  newtonian_mechanics: GEN_CH8_NEWTONIAN,
  work_energy_power: GEN_CH9_WORK_ENERGY,
  thermodynamics: GEN_CH10_THERMODYNAMICS,
  current_electricity: GEN_CH11_CURRENT,
  gravitation: GEN_CH12_GRAVITATION,
  geometric_optics: GEN_CH13_GEOMETRIC_OPTICS,
  static_electricity: GEN_CH14_STATIC_ELECTRICITY,
  nuclear_physics: GEN_CH15_NUCLEAR_PHYSICS,
  modern_physics: GEN_CH16_MODERN_PHYSICS,
};

export const ALL_GENERATORS: Record<number, SubFormulaGenerator[]> = Object.assign(
  {},
  ...Object.values(CHAPTER_GENERATOR_REGISTRY)
);

export const MAX_RECENT_Q = 6;

export interface QuizSessionTracker {
  rrCursor: Map<number, number>;
  recentQ: Map<number, string[]>;
}

export function createSessionTracker(): QuizSessionTracker {
  return {
    rrCursor: new Map<number, number>(),
    recentQ: new Map<number, string[]>(),
  };
}

export function generateNextQuestion(
  typeId: number,
  tracker: QuizSessionTracker,
  rng: Rng = Math.random
): GeneratedQuestion {
  const generators = ALL_GENERATORS[typeId];
  if (!generators || generators.length === 0) {
    throw new Error(`No generators registered for physics type #${typeId}`);
  }

  const cursor = tracker.rrCursor.get(typeId) ?? 0;
  const formulaIndex = cursor % generators.length;
  tracker.rrCursor.set(typeId, cursor + 1);

  const subGen = generators[formulaIndex];
  const recent = tracker.recentQ.get(typeId) ?? [];

  let chosen = subGen.generate(rng);
  for (let attempt = 0; attempt < 24; attempt++) {
    if (!recent.includes(chosen.signature)) {
      break;
    }
    chosen = subGen.generate(rng);
  }

  const updatedRecent = [...recent, chosen.signature].slice(-MAX_RECENT_Q);
  tracker.recentQ.set(typeId, updatedRecent);

  const { options, correctIndex } = uniqueOpts(
    chosen.correct,
    chosen.distractors,
    rng
  );

  return {
    signature: chosen.signature,
    typeId,
    formulaIndex,
    formulaLabel: subGen.formulaLabel,
    prompt: chosen.prompt,
    options,
    correctIndex,
    explanation: chosen.explanation,
  };
}

export { shuffle, uniqueOpts } from './quizCore';

export const PARAMETRIC_STATIC_THRESHOLD = 9;
export const PARAMETRIC_SUBFORMULA_CAP = 5;

function makeDeckRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

const uniqueDeckCache = new Map<number, GeneratedQuestion[]>();

/**
 * Returns a deterministic, deduplicated, sub-formula-interleaved deck of all
 * unique questions for the given typeId.
 * - Static pools (<= 9 unique items per sub-formula) return every unique question once.
 * - Parametric/random sub-formulas (> 9 unique items) are capped to 5 distinct variations.
 */
export function getUniqueDeckForType(typeId: number): GeneratedQuestion[] {
  const cached = uniqueDeckCache.get(typeId);
  if (cached) return cached;

  const generators = ALL_GENERATORS[typeId];
  if (!generators || generators.length === 0) {
    throw new Error(`No generators registered for physics type #${typeId}`);
  }

  const rng = makeDeckRng(20260401 + typeId * 7919);

  // Collect unique raw items per sub-formula generator
  const perSubFormula: Array<{
    formulaIndex: number;
    formulaLabel: string;
    items: ReturnType<SubFormulaGenerator['generate']>[];
  }> = generators.map((subGen, formulaIndex) => {
    const seen = new Set<string>();
    const items: ReturnType<SubFormulaGenerator['generate']>[] = [];
    let consecutiveDupes = 0;

    for (let attempt = 0; attempt < 240; attempt++) {
      const raw = subGen.generate(rng);
      if (seen.has(raw.signature)) {
        consecutiveDupes++;
        if (consecutiveDupes >= 45 && items.length >= 1) {
          break;
        }
        continue;
      }
      consecutiveDupes = 0;
      seen.add(raw.signature);
      items.push(raw);
    }

    const cappedItems =
      items.length > PARAMETRIC_STATIC_THRESHOLD
        ? items.slice(0, PARAMETRIC_SUBFORMULA_CAP)
        : items;

    return {
      formulaIndex,
      formulaLabel: subGen.formulaLabel,
      items: cappedItems,
    };
  });

  // Interleave across sub-formulas so concepts alternate nicely; dedupe globally by signature
  const maxLen = Math.max(0, ...perSubFormula.map((g) => g.items.length));
  const globalSeen = new Set<string>();
  const deck: GeneratedQuestion[] = [];

  for (let idx = 0; idx < maxLen; idx++) {
    for (const sub of perSubFormula) {
      const raw = sub.items[idx];
      if (!raw || globalSeen.has(raw.signature)) continue;
      globalSeen.add(raw.signature);

      const { options, correctIndex } = uniqueOpts(
        raw.correct,
        raw.distractors,
        rng
      );

      deck.push({
        signature: raw.signature,
        typeId,
        formulaIndex: sub.formulaIndex,
        formulaLabel: sub.formulaLabel,
        prompt: raw.prompt,
        options,
        correctIndex,
        explanation: raw.explanation,
      });
    }
  }

  uniqueDeckCache.set(typeId, deck);
  return deck;
}

export function getUniqueDeckLength(typeId: number): number {
  return getUniqueDeckForType(typeId).length;
}

export function getTotalUniqueQuestionCount(typeIds?: readonly number[]): number {
  const ids = typeIds ?? Object.keys(ALL_GENERATORS).map(Number);
  let total = 0;
  for (const id of ids) {
    total += getUniqueDeckLength(id);
  }
  return total;
}

