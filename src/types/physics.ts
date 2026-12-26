export type ChapterId =
  | 'magnetism'
  | 'periodic_motion'
  | 'ideal_gas'
  | 'matter_properties'
  | 'physical_optics'
  | 'semiconductor'
  | 'vector'
  | 'newtonian_mechanics'
  | 'work_energy_power'
  | 'thermodynamics'
  | 'current_electricity'
  | 'gravitation'
  | 'geometric_optics'
  | 'static_electricity'
  | 'nuclear_physics'
  | 'modern_physics';

export type PriorityTier = 'high' | 'medium' | 'low';

export type ExamFocus = 'both' | 'jnu' | 'agri';

export interface ChapterMeta {
  id: ChapterId;
  nameBn: string;
  nameEn: string;
  paperInfo: string;
  examHighlight: string;
  typeCount: number;
  shortDesc: string;
}

export interface SubFormula {
  id: string;
  label: string;
  latex: string;
  note?: string;
}

export interface SolvedStep {
  label: string;
  content: string;
}

export interface SolvedExample {
  source: string;
  problem: string;
  steps: SolvedStep[];
  answer: string;
}

export interface PhysicsTypeItem {
  id: number;
  chapterId: ChapterId;
  title: string;
  tier: PriorityTier;
  examFocus: ExamFocus;
  examTags: string[];
  speedShortcut: string;
  formulas: SubFormula[];
  whenAndUnits: string[];
  basicDerivation: string;
  solvedExamples: SolvedExample[];
  jnuTrap: string;
  writtenTip?: string;
}

export interface QuizExplanation {
  formulaUsed: string;
  whyThisValue: string;
  steps: string[];
}

export interface GeneratedQuestion {
  signature: string;
  typeId: number;
  formulaIndex: number;
  formulaLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: QuizExplanation;
}

export interface TypeMastery {
  correct: number;
  total: number;
  masteredSignatures: string[];
}

export type MasteryMap = Record<number, TypeMastery>;

export interface MistakeRecord {
  signature: string;
  typeId: number;
  question: GeneratedQuestion;
  selectedIndex: number;
  recordedAt: number;
}

export type MockTestScope = 'all' | ChapterId;

export interface MockQuestionItem {
  index: number;
  chapterId: ChapterId;
  typeId: number;
  typeTitle: string;
  question: GeneratedQuestion;
}

export interface MockChapterSummary {
  chapterId: ChapterId;
  chapterNameBn: string;
  correct: number;
  wrong: number;
  skipped: number;
  total: number;
  weakTypeIds: number[];
}

export interface MockEvaluation {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  netScore: number;
  negativePenalty: number;
  accuracyPct: number;
  chapterSummaries: MockChapterSummary[];
  weakTypeIds: number[];
}
