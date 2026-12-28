import React from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  APP_BRAND_IDENTITY,
  HEADER_IDENTITY,
  PAGE_MOTIVATIONS,
  TOTAL_QUESTIONS,
  findQuestionByNumber,
  findStimulusById,
} from '../data/examData';
import type { OptionKey } from '../types/exam';
import type { NarrationStatus } from '../utils/narration';
import { ExplanationPanel } from './ExplanationPanel';
import { RichText } from './RichText';

interface ExplanationPageProps {
  questionNumber: number;
  answers: Record<number, OptionKey>;
  isFullscreen: boolean;
  narrationActiveId: string;
  narrationStatus: NarrationStatus;
  narrationSupported: boolean;
  onChangeQuestion: (num: number) => void;
  onBack: () => void;
  onToggleFullscreen: () => void;
  onNarrate: (text: string, id: string) => void;
  onPauseNarration: () => void;
  onResumeNarration: () => void;
  onStopNarration: () => void;
  onRepeatNarration: () => void;
}

export const ExplanationPage: React.FC<ExplanationPageProps> = ({
  questionNumber,
  answers,
  isFullscreen,
  narrationActiveId,
  narrationStatus,
  narrationSupported,
  onChangeQuestion,
  onBack,
  onToggleFullscreen,
  onNarrate,
  onPauseNarration,
  onResumeNarration,
  onStopNarration,
  onRepeatNarration,
}) => {
  const question = findQuestionByNumber(questionNumber);
  const stimulus = question ? findStimulusById(question.stimulusId) : undefined;

  if (!question || !stimulus) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#050B18]/94 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali</span>
            </button>
            <span className="truncate font-display text-xs font-bold text-amber-300 sm:text-sm">
              {HEADER_IDENTITY}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8 space-y-6 animate-enter">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-cyan-300">
              {stimulus.label} · {stimulus.title}
            </p>
            <h1 className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              Pembahasan Lengkap Soal Nomor {question.number}
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Kompetensi: {question.competency}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={question.number <= 1}
              onClick={() => onChangeQuestion(question.number - 1)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>
            <button
              type="button"
              disabled={question.number >= TOTAL_QUESTIONS}
              onClick={() => onChangeQuestion(question.number + 1)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 disabled:opacity-40 cursor-pointer"
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Ringkasan Naskah Soal */}
        <section className="rounded-2xl border border-slate-800 bg-[#0A1529] p-5 sm:p-6">
          <h2 className="text-xs font-semibold text-slate-400">Naskah Pertanyaan</h2>
          <p className="mt-2 text-base font-medium leading-relaxed text-white">
            <RichText text={question.stem} />
          </p>
          {question.numberedStatements && (
            <ol className="mt-3 space-y-1.5 text-sm text-slate-200">
              {question.numberedStatements.map((st) => (
                <li key={st.num}>
                  <span className="font-mono-tabular font-bold text-cyan-300 mr-2">
                    ({st.num})
                  </span>
                  <RichText text={st.text} />
                </li>
              ))}
            </ol>
          )}
          {question.stemAfterStatements && (
            <p className="mt-3 text-base font-medium text-white">
              <RichText text={question.stemAfterStatements} />
            </p>
          )}
          <div className="mt-4 grid gap-2 sm:grid-cols-1">
            {question.options.map((opt) => {
              const isKey = opt.key === question.correctAnswer;
              const isUser = answers[question.number] === opt.key;
              return (
                <div
                  key={opt.key}
                  className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2 text-sm ${
                    isKey
                      ? 'border-emerald-400/50 bg-emerald-500/12 text-emerald-100'
                      : isUser
                        ? 'border-rose-400/50 bg-rose-500/12 text-rose-100'
                        : 'border-slate-800 bg-slate-900/50 text-slate-300'
                  }`}
                >
                  <span className="font-mono-tabular font-bold">{opt.key}.</span>
                  <span className="flex-1">
                    <RichText text={opt.text} />
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Full Explanation Panel */}
        <ExplanationPanel
          showFullHeader
          question={question}
          selectedOption={answers[question.number]}
          narrationActiveId={narrationActiveId}
          narrationStatus={narrationStatus}
          narrationSupported={narrationSupported}
          onNarrate={onNarrate}
          onPause={onPauseNarration}
          onResume={onResumeNarration}
          onStop={onStopNarration}
          onRepeat={onRepeatNarration}
        />
      </main>

      <footer className="border-t border-slate-800/80 py-4 px-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <span>{PAGE_MOTIVATIONS.EXPLANATION}</span>
          <span className="font-medium text-slate-500 whitespace-nowrap shrink-0">
            {APP_BRAND_IDENTITY} · SNBT 2027
          </span>
        </div>
      </footer>
    </div>
  );
};
