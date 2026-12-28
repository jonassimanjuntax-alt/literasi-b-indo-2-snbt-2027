import React, { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Flag,
  LayoutGrid,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  APP_BRAND_IDENTITY,
  HEADER_IDENTITY,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
  buildQuestionNarration,
  buildStimulusNarration,
} from '../data/examData';
import type { ExamMode, OptionKey } from '../types/exam';
import type { NarrationStatus } from '../utils/narration';
import { ExplanationPanel } from './ExplanationPanel';
import { NarrationBar } from './NarrationBar';
import { RichText } from './RichText';

interface ExamWorkspaceProps {
  mode: ExamMode;
  currentSlideIndex: number;
  answers: Record<number, OptionKey>;
  flagged: number[];
  revealedExplanations: number[];
  remainingSeconds: number;
  isFullscreen: boolean;
  narrationActiveId: string;
  narrationStatus: NarrationStatus;
  narrationSupported: boolean;
  onSelectAnswer: (questionNumber: number, option: OptionKey) => void;
  onToggleFlag: (questionNumber: number) => void;
  onToggleExplanation: (questionNumber: number) => void;
  onOpenFullExplanation: (questionNumber: number) => void;
  onClearQuestionAnswer: (questionNumber: number) => void;
  onChangeSlide: (index: number) => void;
  onBackDashboard: () => void;
  onFinishTryOut: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
  onNarrate: (text: string, id: string) => void;
  onPauseNarration: () => void;
  onResumeNarration: () => void;
  onStopNarration: () => void;
  onRepeatNarration: () => void;
}

function formatTimer(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  mode,
  currentSlideIndex,
  answers,
  flagged,
  revealedExplanations,
  remainingSeconds,
  isFullscreen,
  narrationActiveId,
  narrationStatus,
  narrationSupported,
  onSelectAnswer,
  onToggleFlag,
  onToggleExplanation,
  onOpenFullExplanation,
  onClearQuestionAnswer,
  onChangeSlide,
  onBackDashboard,
  onFinishTryOut,
  onToggleFullscreen,
  onRequestReset,
  onNarrate,
  onPauseNarration,
  onResumeNarration,
  onStopNarration,
  onRepeatNarration,
}) => {
  const topRef = useRef<HTMLDivElement | null>(null);
  const questionRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const group = STIMULUS_GROUPS[currentSlideIndex] || STIMULUS_GROUPS[0];
  const isTryOut = mode === 'TRYOUT';
  const answeredTotal = Object.keys(answers).length;
  const isTimeLow = isTryOut && remainingSeconds <= 300; // <= 5 menit

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [currentSlideIndex]);

  const jumpToQuestion = (qNum: number) => {
    const targetSlide = STIMULUS_GROUPS.findIndex((s) =>
      s.questions.some((q) => q.number === qNum)
    );
    if (targetSlide === -1) return;

    if (targetSlide !== currentSlideIndex) {
      onChangeSlide(targetSlide);
      window.setTimeout(() => {
        questionRefs.current[qNum]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    } else {
      questionRefs.current[qNum]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const stimulusNarrationId = `stim-${group.id}`;

  return (
    <div ref={topRef} className="min-h-screen flex flex-col">
      {/* Consistent Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#050B18]/94 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white cursor-pointer"
              aria-label="Kembali ke dashboard"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <span className="truncate font-display text-xs font-bold tracking-wide text-amber-300 sm:text-sm">
              {HEADER_IDENTITY}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isTryOut ? (
              <div
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-bold ${
                  isTimeLow
                    ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                    : 'border-cyan-400/40 bg-cyan-500/10 text-cyan-200'
                }`}
                aria-label="Sisa waktu try out"
              >
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{formatTimer(remainingSeconds)}</span>
              </div>
            ) : (
              <span className="hidden md:inline text-xs font-semibold text-cyan-300 whitespace-nowrap shrink-0">
                Mode Latihan
              </span>
            )}

            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 cursor-pointer"
              aria-label="Reset progres"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">RESET PROGRES</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 space-y-6">
        {/* Slide Navigation & Progress Strip */}
        <section className="flex flex-col gap-4 rounded-2xl border border-slate-800/90 bg-[#091326] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-mono-tabular">
              <span className="font-sans font-bold text-white">
                {group.label} ({group.questionRangeLabel})
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>
                Slide {currentSlideIndex + 1} dari {STIMULUS_GROUPS.length}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-cyan-300">
                Terjawab {answeredTotal}/{TOTAL_QUESTIONS}
              </span>
              {flagged.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-amber-300">Ditandai {flagged.length}</span>
                </>
              )}
            </div>

            {isTryOut && (
              <button
                type="button"
                onClick={onFinishTryOut}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:from-amber-400 hover:to-amber-500 cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>SELESAI TRY OUT</span>
              </button>
            )}
          </div>

          {/* Segmented Slide Selector */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Pilih kelompok stimulus">
            {STIMULUS_GROUPS.map((sg, idx) => {
              const active = idx === currentSlideIndex;
              const doneCount = sg.questions.filter((q) => Boolean(answers[q.number])).length;
              return (
                <button
                  key={sg.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeSlide(idx)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/60'
                      : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{sg.label}</span>
                  <span className="font-mono-tabular text-[11px] opacity-80">
                    ({doneCount}/5)
                  </span>
                </button>
              );
            })}
          </div>

          {/* 1-30 Number Navigator */}
          <div className="border-t border-slate-800/80 pt-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <LayoutGrid className="h-3.5 w-3.5 text-cyan-400" />
                Navigasi Nomor Soal (1–{TOTAL_QUESTIONS})
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-emerald-300">■ Terjawab</span>
                <span className="text-amber-300">⚑ Ditandai</span>
                <span className="text-slate-400">□ Belum dijawab</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {STIMULUS_GROUPS.flatMap((sg) =>
                sg.questions.map((q) => {
                  const isAnswered = Boolean(answers[q.number]);
                  const isFlagged = flagged.includes(q.number);
                  const inCurrentSlide = sg.id === group.id;

                  let style =
                    'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-400/60';
                  if (isFlagged) {
                    style = 'border-amber-400/70 bg-amber-500/20 text-amber-200';
                  } else if (isAnswered) {
                    style = 'border-emerald-400/60 bg-emerald-500/18 text-emerald-200';
                  }

                  return (
                    <button
                      key={q.number}
                      type="button"
                      onClick={() => jumpToQuestion(q.number)}
                      aria-label={`Nomor ${q.number}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}${isFlagged ? ', ditandai' : ''}`}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border font-mono-tabular text-xs font-semibold transition-all cursor-pointer ${style} ${
                        inCurrentSlide ? 'ring-1 ring-cyan-400/50' : ''
                      }`}
                    >
                      {q.number}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Two-Column Grouped Stimulus & Questions Layout */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* LEFT: Shared Stimulus Reading Box (Sticky on Desktop) */}
          <aside className="lg:col-span-6 lg:sticky lg:top-[76px]">
            <div className="neon-beam-frame">
              <div className="neon-beam-inner p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    {group.label} · {group.questionRangeLabel}
                  </span>
                  <span>{group.subtitle}</span>
                </div>

                <h2 className="font-display mt-2.5 text-xl font-extrabold leading-snug text-white sm:text-2xl text-balance">
                  {group.title}
                </h2>

                <p className="mt-2 text-xs italic text-amber-200/90">
                  {group.introInstruction}
                </p>

                <div className="mt-4 border-y border-slate-700/60 py-3">
                  <NarrationBar
                    controlId={stimulusNarrationId}
                    label="Bacakan seluruh stimulus"
                    activeId={narrationActiveId}
                    status={narrationStatus}
                    supported={narrationSupported}
                    onPlay={() =>
                      onNarrate(buildStimulusNarration(group), stimulusNarrationId)
                    }
                    onPause={onPauseNarration}
                    onResume={onResumeNarration}
                    onStop={onStopNarration}
                    onRepeat={onRepeatNarration}
                  />
                </div>

                <div className="reading-scroll mt-5 space-y-4 text-[15.5px] leading-[1.85] text-slate-100 lg:max-h-[calc(100vh-300px)] lg:overflow-y-auto lg:pr-3">
                  {group.paragraphs.map((para, idx) => (
                    <p key={idx} className="indent-6 text-pretty">
                      <RichText text={para} />
                    </p>
                  ))}
                  <p className="pt-2 text-xs italic text-slate-400 indent-0">
                    {group.sourceNote}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT: All 5 Questions Linked to This Shared Stimulus */}
          <div className="space-y-6 lg:col-span-6">
            {group.questions.map((question) => {
              const selected = answers[question.number];
              const isFlagged = flagged.includes(question.number);
              const isRevealed =
                !isTryOut && revealedExplanations.includes(question.number);
              const isCorrect = selected === question.correctAnswer;
              const qNarrationId = `q-${question.number}`;

              return (
                <article
                  key={question.number}
                  ref={(el) => {
                    questionRefs.current[question.number] = el as HTMLDivElement | null;
                  }}
                  className="space-y-4"
                >
                  <div className="neon-beam-frame--question">
                    <div className="neon-beam-inner--question p-5 sm:p-6">
                      {/* Question Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono-tabular text-sm font-bold text-cyan-300">
                            Soal {question.number}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="text-slate-300">{question.competency}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {selected && !isTryOut && (
                            <button
                              type="button"
                              onClick={() => onClearQuestionAnswer(question.number)}
                              className="text-xs text-slate-400 transition-colors hover:text-slate-100 cursor-pointer"
                            >
                              Ulangi Soal
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onToggleFlag(question.number)}
                            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                              isFlagged
                                ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                                : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-amber-400/40 hover:text-amber-200'
                            }`}
                          >
                            <Flag className="h-3 w-3" />
                            <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Question Stem */}
                      <div className="mt-4 text-[15.5px] font-medium leading-relaxed text-white">
                        <RichText text={question.stem} />
                      </div>

                      {/* Numbered Statements (e.g. Soal 3 format matching PDF) */}
                      {question.numberedStatements && (
                        <ol className="mt-3.5 space-y-2.5 rounded-xl bg-slate-900/70 p-4 border border-slate-800">
                          {question.numberedStatements.map((st) => (
                            <li
                              key={st.num}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                            >
                              <span className="font-mono-tabular font-bold text-cyan-300 shrink-0">
                                ({st.num})
                              </span>
                              <span>
                                <RichText text={st.text} />
                              </span>
                            </li>
                          ))}
                        </ol>
                      )}

                      {question.stemAfterStatements && (
                        <p className="mt-3.5 text-[15.5px] font-medium leading-relaxed text-white">
                          <RichText text={question.stemAfterStatements} />
                        </p>
                      )}

                      {/* Narration for Question + Options */}
                      <div className="mt-4">
                        <NarrationBar
                          compact
                          controlId={qNarrationId}
                          label={`Soal ${question.number}`}
                          activeId={narrationActiveId}
                          status={narrationStatus}
                          supported={narrationSupported}
                          onPlay={() =>
                            onNarrate(buildQuestionNarration(question), qNarrationId)
                          }
                          onPause={onPauseNarration}
                          onResume={onResumeNarration}
                          onStop={onStopNarration}
                          onRepeat={onRepeatNarration}
                        />
                      </div>

                      {/* Options A - E */}
                      <div className="mt-4 space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${question.number}`}>
                        {question.options.map((opt) => {
                          const isPicked = selected === opt.key;
                          const isKeyOption = opt.key === question.correctAnswer;

                          let boxClass =
                            'border-slate-700/80 bg-[#0A1529]/80 text-slate-200 hover:border-cyan-400/60 hover:bg-slate-800/70';
                          let letterClass = 'bg-slate-800 text-slate-200';
                          let statusNode: React.ReactNode = null;

                          if (isRevealed) {
                            if (isKeyOption) {
                              boxClass =
                                'border-emerald-400/70 bg-emerald-500/15 text-emerald-50';
                              letterClass = 'bg-emerald-500 text-slate-950';
                              statusNode = (
                                <CheckCircle2 className="ml-auto h-4.5 w-4.5 shrink-0 text-emerald-300" />
                              );
                            } else if (isPicked && !isKeyOption) {
                              boxClass =
                                'border-rose-400/70 bg-rose-500/15 text-rose-50';
                              letterClass = 'bg-rose-500 text-white';
                              statusNode = (
                                <XCircle className="ml-auto h-4.5 w-4.5 shrink-0 text-rose-300" />
                              );
                            }
                          } else if (isPicked) {
                            boxClass =
                              'border-cyan-400/80 bg-cyan-500/18 text-white ring-1 ring-cyan-400/40';
                            letterClass = 'bg-cyan-400 text-slate-950';
                          }

                          return (
                            <button
                              key={opt.key}
                              type="button"
                              role="radio"
                              aria-checked={isPicked}
                              onClick={() => onSelectAnswer(question.number, opt.key)}
                              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition-all cursor-pointer ${boxClass}`}
                            >
                              <span
                                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono-tabular text-xs font-bold ${letterClass}`}
                              >
                                {opt.key}
                              </span>
                              <span className="flex-1">
                                <RichText text={opt.text} />
                              </span>
                              {statusNode}
                            </button>
                          );
                        })}
                      </div>

                      {/* Practice Mode Feedback + BUKA PEMBAHASAN Button */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                        {isTryOut ? (
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                            <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                            Kunci &amp; pembahasan dibuka setelah try out selesai.
                          </span>
                        ) : (
                          <>
                            <div className="text-xs font-semibold">
                              {selected ? (
                                isRevealed ? (
                                  isCorrect ? (
                                    <span className="text-emerald-300">
                                      Tepat! Jawaban Anda benar ({selected}).
                                    </span>
                                  ) : (
                                    <span className="text-rose-300">
                                      Kurang tepat. Kunci jawaban: {question.correctAnswer}.
                                    </span>
                                  )
                                ) : (
                                  <span className="text-cyan-300">
                                    Jawaban tersimpan: {selected}
                                  </span>
                                )
                              ) : (
                                <span className="text-slate-400">Pilih salah satu opsi A–E</span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => onToggleExplanation(question.number)}
                              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-emerald-400/50 bg-emerald-500/12 px-4 py-2 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/22 hover:text-white cursor-pointer"
                            >
                              {isRevealed ? (
                                <>
                                  <EyeOff className="h-3.5 w-3.5" />
                                  <span>TUTUP PEMBAHASAN</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>BUKA PEMBAHASAN</span>
                                </>
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Inline Explanation Panel (Mode Latihan) */}
                  {isRevealed && (
                    <ExplanationPanel
                      question={question}
                      selectedOption={selected}
                      narrationActiveId={narrationActiveId}
                      narrationStatus={narrationStatus}
                      narrationSupported={narrationSupported}
                      onNarrate={onNarrate}
                      onPause={onPauseNarration}
                      onResume={onResumeNarration}
                      onStop={onStopNarration}
                      onRepeat={onRepeatNarration}
                      onOpenFullPage={() => onOpenFullExplanation(question.number)}
                    />
                  )}
                </article>
              );
            })}

            {/* Slide Prev / Next Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#091326] p-4">
              <button
                type="button"
                disabled={currentSlideIndex === 0}
                onClick={() => onChangeSlide(currentSlideIndex - 1)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Teks Sebelumnya</span>
              </button>

              <span className="font-mono-tabular text-xs text-slate-400">
                {group.label} · {currentSlideIndex + 1}/{STIMULUS_GROUPS.length}
              </span>

              {currentSlideIndex < STIMULUS_GROUPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onChangeSlide(currentSlideIndex + 1)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-xs font-bold text-white transition-all hover:from-cyan-400 hover:to-blue-500 cursor-pointer"
                >
                  <span>Teks Berikutnya</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : isTryOut ? (
                <button
                  type="button"
                  onClick={onFinishTryOut}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-2.5 text-xs font-bold text-slate-950 transition-all hover:from-amber-400 hover:to-amber-500 cursor-pointer"
                >
                  <span>SELESAI TRY OUT</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackDashboard}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-5 py-2.5 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25 cursor-pointer"
                >
                  <span>Kembali ke Dashboard</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Unique Motivational Footer Per Slide */}
      <footer className="mt-8 border-t border-slate-800/90 bg-[#050B18] py-4 px-5 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 text-center text-xs sm:flex-row sm:text-left">
          <span className="font-medium text-cyan-200/90">
            &ldquo;{group.footerMotivation}&rdquo;
          </span>
          <span className="text-slate-500 whitespace-nowrap shrink-0">
            {APP_BRAND_IDENTITY} · {group.label} · SNBT 2027
          </span>
        </div>
      </footer>
    </div>
  );
};
