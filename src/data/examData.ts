import type { QuestionItem, StimulusGroup } from '../types/exam';
import { stimuliPart1 } from './literasiPart1';
import { stimuliPart2 } from './literasiPart2';

export const APP_TITLE_LINE1 = 'LITERASI DALAM BAHASA INDONESIA';
export const APP_TITLE_LINE2 = 'GACOR MISTER JONAS 2';
export const APP_BRAND_IDENTITY = 'GACOR MISTER JONAS';
export const APP_PROGRAM_LABEL = 'PROGRAM LATIHAN DAN TRY OUT SNBT 2027';
export const HEADER_IDENTITY = 'GACOR MISTER JONAS | LITERASI BAHASA INDONESIA | SNBT 2027';

export const COVER_HERO_IMAGE = '/src/assets/images/cover_hero_literacy_1798461606204.jpg';
export const DASHBOARD_BANNER_IMAGE = '/src/assets/images/dashboard_banner_literacy_1798461606963.jpg';

export const STIMULUS_GROUPS: StimulusGroup[] = [...stimuliPart1, ...stimuliPart2];

export const ALL_QUESTIONS: QuestionItem[] = STIMULUS_GROUPS.flatMap((g) => g.questions);

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length; // 30 soal persis sesuai PDF

/** Kutipan motivasi unik untuk setiap halaman agar tidak pernah berulang. */
export const PAGE_MOTIVATIONS: Record<string, string> = {
  COVER: 'Siapkan pikiran tajammu — setiap paragraf adalah peluang meraih skor unggul!',
  DASHBOARD: 'Konsistensi latihan kecil hari ini adalah tiket kampus impian esok hari.',
  RESULTS: 'Hasil hari ini bukan batas akhir, melainkan peta jalan menuju puncak SNBT 2027!',
  EXPLANATION: 'Memahami mengapa opsi lain salah sama berharganya dengan menemukan kunci benar.',
};

export function findQuestionByNumber(num: number): QuestionItem | undefined {
  return ALL_QUESTIONS.find((q) => q.number === num);
}

export function findStimulusById(id: string): StimulusGroup | undefined {
  return STIMULUS_GROUPS.find((s) => s.id === id);
}

export function findSlideIndexByQuestion(num: number): number {
  const idx = STIMULUS_GROUPS.findIndex((s) => s.questions.some((q) => q.number === num));
  return idx >= 0 ? idx : 0;
}

/** Format lengkap teks stimulus + pertanyaan untuk dibacakan narator */
export function buildStimulusNarration(group: StimulusGroup): string {
  const intro = `${group.label}. ${group.title}. ${group.introInstruction}`;
  const body = group.paragraphs.join(' ');
  return `${intro} ${body}`;
}

export function buildQuestionNarration(q: QuestionItem): string {
  const parts: string[] = [`Soal nomor ${q.number}. ${q.stem}`];
  if (q.numberedStatements?.length) {
    for (const st of q.numberedStatements) {
      parts.push(`Pernyataan nomor ${st.num}: ${st.text}`);
    }
  }
  if (q.stemAfterStatements) {
    parts.push(q.stemAfterStatements);
  }
  for (const opt of q.options) {
    parts.push(`Pilihan ${opt.key}: ${opt.text}`);
  }
  return parts.join(' ');
}

export function buildExplanationNarration(q: QuestionItem, mode: 'formal' | 'cepat' | 'all'): string {
  const ex = q.explanation;
  if (mode === 'formal') {
    return `Pembahasan formal soal nomor ${q.number}. Kunci jawaban yang benar adalah pilihan ${q.correctAnswer}. ${ex.formalExplanation} Analisis stimulus: ${ex.stimulusAnalysis} Alasan pilihan ${q.correctAnswer} benar: ${ex.whyCorrect}`;
  }
  if (mode === 'cepat') {
    return `Pembahasan cara cepat soal nomor ${q.number}. Kunci jawaban: ${q.correctAnswer}. ${ex.fastTrackStrategy} Tips SNBT: ${ex.snbtTips}`;
  }
  return `Pembahasan soal nomor ${q.number}. Kunci jawaban yang benar adalah pilihan ${q.correctAnswer}. ${ex.formalExplanation} Strategi cepat: ${ex.fastTrackStrategy} Tips SNBT: ${ex.snbtTips}`;
}
