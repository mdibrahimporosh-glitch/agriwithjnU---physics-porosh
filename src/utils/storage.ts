import type { MasteryMap, MistakeRecord, TypeMastery } from '../types/physics';

export const MASTERY_KEY = 'jnu_physics_part2_v1';
export const MISTAKES_KEY = 'jnu_physics_part2_v1_mistakes';
const SOUND_KEY = 'jnu_physics_part2_v1_sound';
const THEME_KEY = 'jnu_physics_part2_v1_theme';

export const MAX_MISTAKES = 40;

function normalizeSignatures(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const entry of raw) {
    if (typeof entry === 'string' && entry.length > 0 && !seen.has(entry)) {
      seen.add(entry);
      out.push(entry);
    }
  }
  return out;
}

export function loadMastery(): MasteryMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MASTERY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: MasteryMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      const id = Number(k);
      if (
        Number.isInteger(id) &&
        v &&
        typeof v === 'object' &&
        typeof (v as { correct?: unknown }).correct === 'number' &&
        typeof (v as { total?: unknown }).total === 'number'
      ) {
        clean[id] = {
          correct: Math.max(0, (v as { correct: number }).correct),
          total: Math.max(0, (v as { total: number }).total),
          masteredSignatures: normalizeSignatures(
            (v as { masteredSignatures?: unknown }).masteredSignatures
          ),
        };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveMastery(map: MasteryMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MASTERY_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota errors
  }
}

export function addMasteredSignature(
  existing: TypeMastery | undefined,
  signature: string,
  isCorrect: boolean
): TypeMastery {
  const prevSigs = existing?.masteredSignatures ?? [];
  const nextSigs =
    isCorrect && signature && !prevSigs.includes(signature)
      ? [...prevSigs, signature]
      : prevSigs;

  return {
    correct: (existing?.correct ?? 0) + (isCorrect ? 1 : 0),
    total: (existing?.total ?? 0) + 1,
    masteredSignatures: nextSigs,
  };
}

export function rollbackMasteryAnswer(
  existing: TypeMastery | undefined,
  signature: string,
  wasCorrect: boolean,
  wasAlreadyMastered: boolean
): TypeMastery {
  const prevSigs = existing?.masteredSignatures ?? [];
  const nextSigs =
    wasCorrect && !wasAlreadyMastered && signature
      ? prevSigs.filter((s) => s !== signature)
      : prevSigs;

  return {
    correct: Math.max(0, (existing?.correct ?? 0) - (wasCorrect ? 1 : 0)),
    total: Math.max(0, (existing?.total ?? 0) - 1),
    masteredSignatures: nextSigs,
  };
}

export function resetTypeMasterySignatures(
  map: MasteryMap,
  typeId: number
): MasteryMap {
  const prev = map[typeId];
  if (!prev) return map;
  return {
    ...map,
    [typeId]: {
      ...prev,
      masteredSignatures: [],
    },
  };
}

export interface TypeCompletionStats {
  masteredCount: number;
  uniqueTotal: number;
  percent: number;
  isComplete: boolean;
}

export function getTypeCompletionStats(
  mastery: TypeMastery | undefined,
  uniqueTotal: number
): TypeCompletionStats {
  const safeTotal = Math.max(0, uniqueTotal);
  const rawCount = mastery?.masteredSignatures?.length ?? 0;
  const masteredCount = Math.min(rawCount, safeTotal);
  const percent = safeTotal > 0 ? Math.round((masteredCount / safeTotal) * 100) : 0;
  const isComplete = safeTotal > 0 && masteredCount >= safeTotal;
  return { masteredCount, uniqueTotal: safeTotal, percent, isComplete };
}

export function upsertMistake(
  existing: MistakeRecord[],
  incoming: MistakeRecord
): MistakeRecord[] {
  const filtered = existing.filter((m) => m.signature !== incoming.signature);
  return [incoming, ...filtered].slice(0, MAX_MISTAKES);
}

export function removeMistakeBySignature(
  existing: MistakeRecord[],
  signature: string
): MistakeRecord[] {
  return existing.filter((m) => m.signature !== signature);
}

export function loadMistakes(): MistakeRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MISTAKES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m): m is MistakeRecord =>
          Boolean(m) &&
          typeof m === 'object' &&
          typeof m.signature === 'string' &&
          typeof m.typeId === 'number' &&
          typeof m.selectedIndex === 'number' &&
          Boolean(m.question) &&
          typeof m.question.prompt === 'string' &&
          Array.isArray(m.question.options) &&
          m.question.options.length === 4
      )
      .slice(0, MAX_MISTAKES);
  } catch {
    return [];
  }
}

export function saveMistakes(list: MistakeRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      MISTAKES_KEY,
      JSON.stringify(list.slice(0, MAX_MISTAKES))
    );
  } catch {
    // Ignore quota errors
  }
}

export function loadSoundPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    if (raw === '0' || raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function saveSoundPref(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

export function loadThemePref(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveThemePref(theme: 'light' | 'dark'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

export interface ProgressBackupPayload {
  version: 1;
  exportedAt: string;
  mastery: MasteryMap;
  mistakes: MistakeRecord[];
}

export interface ParsedProgressBackup {
  mastery: MasteryMap;
  mistakes: MistakeRecord[];
  masteredCount: number;
  mistakeCount: number;
}

function normalizeMasteryRecord(raw: unknown): MasteryMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const clean: MasteryMap = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const id = Number(k);
    if (
      Number.isInteger(id) &&
      id > 0 &&
      v &&
      typeof v === 'object' &&
      !Array.isArray(v) &&
      typeof (v as { correct?: unknown }).correct === 'number' &&
      Number.isFinite((v as { correct: number }).correct) &&
      typeof (v as { total?: unknown }).total === 'number' &&
      Number.isFinite((v as { total: number }).total)
    ) {
      clean[id] = {
        correct: Math.max(0, Math.floor((v as { correct: number }).correct)),
        total: Math.max(0, Math.floor((v as { total: number }).total)),
        masteredSignatures: normalizeSignatures(
          (v as { masteredSignatures?: unknown }).masteredSignatures
        ),
      };
    }
  }
  return clean;
}

function normalizeMistakesArray(raw: unknown): MistakeRecord[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const valid: MistakeRecord[] = [];
  for (const m of raw) {
    if (
      m &&
      typeof m === 'object' &&
      typeof (m as MistakeRecord).signature === 'string' &&
      (m as MistakeRecord).signature.length > 0 &&
      !seen.has((m as MistakeRecord).signature) &&
      typeof (m as MistakeRecord).typeId === 'number' &&
      Number.isInteger((m as MistakeRecord).typeId) &&
      typeof (m as MistakeRecord).selectedIndex === 'number' &&
      (m as MistakeRecord).question &&
      typeof (m as MistakeRecord).question.prompt === 'string' &&
      Array.isArray((m as MistakeRecord).question.options) &&
      (m as MistakeRecord).question.options.length === 4
    ) {
      seen.add((m as MistakeRecord).signature);
      valid.push(m as MistakeRecord);
      if (valid.length >= MAX_MISTAKES) break;
    }
  }
  return valid;
}

export function serializeProgressBackup(
  mastery: MasteryMap,
  mistakes: MistakeRecord[],
  nowIso: string = new Date().toISOString()
): string {
  const payload: ProgressBackupPayload = {
    version: 1,
    exportedAt: nowIso,
    mastery: normalizeMasteryRecord(mastery),
    mistakes: normalizeMistakesArray(mistakes),
  };
  return JSON.stringify(payload, null, 2);
}

export function parseProgressBackup(rawJson: string): ParsedProgressBackup {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('ফাইলটি সঠিক JSON ব্যাকআপ নয়।');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('ব্যাকআপ ফাইলের কাঠামো সঠিক নয়।');
  }

  const obj = parsed as Record<string, unknown>;
  const hasMastery = obj.mastery && typeof obj.mastery === 'object' && !Array.isArray(obj.mastery);
  const hasMistakes = Array.isArray(obj.mistakes);

  if (!hasMastery && !hasMistakes) {
    throw new Error('এই ফাইলে কোনো প্রগ্রেস বা ভুলের ডেটা পাওয়া যায়নি।');
  }

  const mastery = hasMastery ? normalizeMasteryRecord(obj.mastery) : {};
  const mistakes = hasMistakes ? normalizeMistakesArray(obj.mistakes) : [];

  const masteredCount = Object.values(mastery).reduce(
    (sum, entry) => sum + (entry.masteredSignatures?.length ?? 0),
    0
  );

  return {
    mastery,
    mistakes,
    masteredCount,
    mistakeCount: mistakes.length,
  };
}

