import { CH1_MAGNETISM } from './ch1_magnetism';
import { CH2_PERIODIC_MOTION } from './ch2_periodic_motion';
import { CH3_IDEAL_GAS } from './ch3_ideal_gas';
import { CH4_MATTER_PROPERTIES } from './ch4_matter_properties';
import { CH5_PHYSICAL_OPTICS } from './ch5_physical_optics';
import { CH6_SEMICONDUCTOR } from './ch6_semiconductor';
import { CH7_VECTOR } from './ch7_vector';
import { CH8_NEWTONIAN_MECHANICS } from './ch8_newtonian_mechanics';
import { CH9_WORK_ENERGY_POWER } from './ch9_work_energy_power';
import { CH10_THERMODYNAMICS } from './ch10_thermodynamics';
import { CH11_CURRENT_ELECTRICITY } from './ch11_current_electricity';
import { CH12_GRAVITATION } from './ch12_gravitation';
import { CH13_GEOMETRIC_OPTICS } from './ch13_geometric_optics';
import { CH14_STATIC_ELECTRICITY } from './ch14_static_electricity';
import { CH15_NUCLEAR_PHYSICS } from './ch15_nuclear_physics';
import { CH16_MODERN_PHYSICS } from './ch16_modern_physics';
import { CHAPTERS } from './chapters';
import type { ChapterId, ChapterMeta, PhysicsTypeItem } from '../types/physics';

export { CHAPTERS, EXAM_FOCUS_LABELS, TIER_LABELS, toBnDigits } from './chapters';

// Plug-and-play chapter data registry: adding Ch 12+ only requires adding ONE entry here + chapters.ts + quizEngine.ts
export const CHAPTER_DATA_REGISTRY: Record<ChapterId, PhysicsTypeItem[]> = {
  magnetism: CH1_MAGNETISM,
  periodic_motion: CH2_PERIODIC_MOTION,
  ideal_gas: CH3_IDEAL_GAS,
  matter_properties: CH4_MATTER_PROPERTIES,
  physical_optics: CH5_PHYSICAL_OPTICS,
  semiconductor: CH6_SEMICONDUCTOR,
  vector: CH7_VECTOR,
  newtonian_mechanics: CH8_NEWTONIAN_MECHANICS,
  work_energy_power: CH9_WORK_ENERGY_POWER,
  thermodynamics: CH10_THERMODYNAMICS,
  current_electricity: CH11_CURRENT_ELECTRICITY,
  gravitation: CH12_GRAVITATION,
  geometric_optics: CH13_GEOMETRIC_OPTICS,
  static_electricity: CH14_STATIC_ELECTRICITY,
  nuclear_physics: CH15_NUCLEAR_PHYSICS,
  modern_physics: CH16_MODERN_PHYSICS,
};

export const TYPES_BY_CHAPTER: Record<ChapterId, PhysicsTypeItem[]> = CHAPTER_DATA_REGISTRY;

export const ALL_TYPES: PhysicsTypeItem[] = CHAPTERS.flatMap(
  (ch) => CHAPTER_DATA_REGISTRY[ch.id] ?? []
);

const TYPE_DISPLAY_NUMBER_MAP = new Map<number, number>();
for (const ch of CHAPTERS) {
  const list = CHAPTER_DATA_REGISTRY[ch.id] ?? [];
  list.forEach((item, idx) => {
    TYPE_DISPLAY_NUMBER_MAP.set(item.id, idx + 1);
  });
}

export function getTypeDisplayNumber(id: number): number {
  return TYPE_DISPLAY_NUMBER_MAP.get(id) ?? id;
}

export function getTypeById(id: number): PhysicsTypeItem | undefined {
  return ALL_TYPES.find((t) => t.id === id);
}

export function getChapterMeta(id: ChapterId): ChapterMeta | undefined {
  return CHAPTERS.find((c) => c.id === id);
}
