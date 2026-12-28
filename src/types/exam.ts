export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AppScreen = 'COVER' | 'DASHBOARD' | 'PRACTICE' | 'TRYOUT' | 'EXPLANATION' | 'RESULTS';

export type ExamMode = 'PRACTICE' | 'TRYOUT';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface OptionAnalysis {
  key: OptionKey;
  reason: string;
}

export interface IrtParameters {
  /** Parameter daya beda (diskriminasi) soal, rentang umum 0.7 - 1.8 */
  discrimination: number;
  /** Parameter tingkat kesulitan soal, rentang umum -1.8 (mudah) s.d. +1.8 (sulit) */
  difficulty: number;
  /** Parameter tebakan semu (pseudo-guessing) untuk PG 5 opsi, umum ~0.12 - 0.18 */
  guessing: number;
}

export interface QuestionExplanation {
  summary: string;
  formalExplanation: string;
  stimulusAnalysis: string;
  reasoningSteps: string[];
  whyCorrect: string;
  optionAnalyses: OptionAnalysis[];
  fastTrackStrategy: string;
  snbtTips: string;
}

export interface QuestionItem {
  number: number; // 1 s.d. 30 sesuai urutan PDF
  stimulusId: string;
  competency: string;
  type: 'multiple-choice' | 'numbered-statements';
  stem: string;
  /** Khusus soal dengan pernyataan bernomor (1)-(4) seperti Soal 3 PDF */
  numberedStatements?: { num: number; text: string }[];
  /** Kalimat penanya setelah daftar pernyataan bernomor */
  stemAfterStatements?: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  irt: IrtParameters;
  explanation: QuestionExplanation;
}

export interface StimulusGroup {
  id: string;
  order: number; // 1 s.d. 6
  label: string; // e.g. "Teks 1"
  title: string;
  subtitle: string;
  sourceNote: string;
  questionRangeLabel: string; // e.g. "Soal 1 s.d. 5"
  introInstruction: string;
  /** Paragraf bacaan (mendukung **tebal** dan *miring* via RichText parser aman) */
  paragraphs: string[];
  questions: QuestionItem[];
  footerMotivation: string;
}

export type EvaluationCategory =
  | 'Perlu Peningkatan'
  | 'Berkembang'
  | 'Baik'
  | 'Sangat Baik'
  | 'Unggul';

export interface StimulusPerformance {
  stimulusId: string;
  label: string;
  title: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
}

export interface IrtEvaluationResult {
  score: number; // 200 - 800
  theta: number; // Estimasi kemampuan (-3.0 s.d. +3.0)
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  category: EvaluationCategory;
  categorySummary: string;
  recommendations: string[];
  perStimulus: StimulusPerformance[];
  modelNote: string;
}

export interface TryOutHistoryEntry {
  id: string;
  completedAt: string;
  durationSeconds: number;
  score: number;
  theta: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  category: EvaluationCategory;
}

export interface ExamProgressState {
  answers: Record<number, OptionKey>;
  flagged: number[];
  revealedExplanations: number[];
  currentSlideIndex: number;
  tryoutRemainingSeconds: number;
  lastMode: ExamMode;
  tryoutStarted: boolean;
  tryoutCompleted: boolean;
  history: TryOutHistoryEntry[];
}
