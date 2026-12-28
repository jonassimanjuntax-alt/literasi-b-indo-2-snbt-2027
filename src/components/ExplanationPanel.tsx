import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Maximize2,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/exam';
import { buildExplanationNarration } from '../data/examData';
import type { NarrationStatus } from '../utils/narration';
import { NarrationBar } from './NarrationBar';

interface ExplanationPanelProps {
  question: QuestionItem;
  selectedOption?: OptionKey;
  narrationActiveId: string;
  narrationStatus: NarrationStatus;
  narrationSupported: boolean;
  onNarrate: (text: string, id: string) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRepeat: () => void;
  onOpenFullPage?: () => void;
  showFullHeader?: boolean;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  question,
  selectedOption,
  narrationActiveId,
  narrationStatus,
  narrationSupported,
  onNarrate,
  onPause,
  onResume,
  onStop,
  onRepeat,
  onOpenFullPage,
  showFullHeader = false,
}) => {
  const isCorrect = selectedOption === question.correctAnswer;
  const ex = question.explanation;
  const formalId = `exp-formal-${question.number}`;
  const fastId = `exp-fast-${question.number}`;

  return (
    <div className="neon-beam-frame--explanation animate-enter">
      <div className="neon-beam-inner--explanation p-5 sm:p-6">
        {/* Header Pembahasan */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Kunci Jawaban: {question.correctAnswer}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            {selectedOption ? (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                  isCorrect ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    Jawaban Anda Benar ({selectedOption})
                  </>
                ) : (
                  <>
                    <XCircle className="h-3.5 w-3.5 shrink-0" />
                    Jawaban Anda: {selectedOption}
                  </>
                )}
              </span>
            ) : (
              <span className="text-xs text-slate-400">Belum dijawab</span>
            )}
          </div>

          {onOpenFullPage && !showFullHeader && (
            <button
              type="button"
              onClick={onOpenFullPage}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-100 cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Layar Pembahasan Penuh</span>
            </button>
          )}
        </div>

        {/* Ringkasan Inti */}
        <p className="mt-4 text-sm font-medium leading-relaxed text-slate-100">
          {ex.summary}
        </p>

        {/* Bagian 1: Pembahasan Formal */}
        <section className="mt-5 border-t border-slate-700/50 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-2 font-display text-sm font-bold text-cyan-300">
              <BookOpen className="h-4 w-4 shrink-0" />
              Pembahasan Formal
            </h4>
            <NarrationBar
              compact
              controlId={formalId}
              label="Pembahasan Formal"
              activeId={narrationActiveId}
              status={narrationStatus}
              supported={narrationSupported}
              onPlay={() => onNarrate(buildExplanationNarration(question, 'formal'), formalId)}
              onPause={onPause}
              onResume={onResume}
              onStop={onStop}
              onRepeat={onRepeat}
            />
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
            {ex.formalExplanation}
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <h5 className="text-xs font-semibold text-amber-300">Analisis Stimulus</h5>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {ex.stimulusAnalysis}
              </p>
            </div>
            <div>
              <h5 className="text-xs font-semibold text-emerald-300">
                Alasan Jawaban {question.correctAnswer} Benar
              </h5>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {ex.whyCorrect}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <h5 className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
              <Target className="h-3.5 w-3.5 shrink-0" />
              Alur Penalaran
            </h5>
            <ol className="mt-2 space-y-1.5 pl-5 text-sm text-slate-300 list-decimal">
              {ex.reasoningSteps.map((step, i) => (
                <li key={i} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Bagian 2: Analisis Semua Opsi A-E */}
        <section className="mt-5 border-t border-slate-700/50 pt-4">
          <h4 className="font-display text-sm font-bold text-slate-100">
            Analisis Setiap Pilihan Jawaban (A–E)
          </h4>
          <ul className="mt-3 divide-y divide-slate-800/80">
            {ex.optionAnalyses.map((item) => {
              const isKey = item.key === question.correctAnswer;
              return (
                <li
                  key={item.key}
                  className="flex items-start gap-3 py-2.5 text-sm leading-relaxed"
                >
                  <span
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono-tabular text-xs font-bold ${
                      isKey
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.key}
                  </span>
                  <span className={isKey ? 'text-emerald-100 font-medium' : 'text-slate-300'}>
                    {item.reason}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Bagian 3: Pembahasan Cara Cepat & Tips SNBT */}
        <section className="mt-5 border-t border-slate-700/50 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-2 font-display text-sm font-bold text-amber-300">
              <Zap className="h-4 w-4 shrink-0" />
              Pembahasan Cara Cepat &amp; Tips SNBT
            </h4>
            <NarrationBar
              compact
              controlId={fastId}
              label="Cara Cepat"
              activeId={narrationActiveId}
              status={narrationStatus}
              supported={narrationSupported}
              onPlay={() => onNarrate(buildExplanationNarration(question, 'cepat'), fastId)}
              onPause={onPause}
              onResume={onResume}
              onStop={onStop}
              onRepeat={onRepeat}
            />
          </div>

          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-amber-500/[0.06] p-4 ring-1 ring-amber-400/20">
              <h5 className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                Strategi Cepat
              </h5>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {ex.fastTrackStrategy}
              </p>
            </div>
            <div className="rounded-xl bg-cyan-500/[0.06] p-4 ring-1 ring-cyan-400/20">
              <h5 className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                Tips &amp; Trik SNBT 2027
              </h5>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {ex.snbtTips}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
