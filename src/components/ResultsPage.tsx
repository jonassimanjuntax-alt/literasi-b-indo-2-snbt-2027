import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  APP_BRAND_IDENTITY,
  HEADER_IDENTITY,
  PAGE_MOTIVATIONS,
} from '../data/examData';
import type { IrtEvaluationResult, TryOutHistoryEntry } from '../types/exam';

interface ResultsPageProps {
  evaluation: IrtEvaluationResult;
  history: TryOutHistoryEntry[];
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onBackDashboard: () => void;
  onRetryTryOut: () => void;
  onReviewQuestion: (questionNumber: number) => void;
  onOpenPracticeReview: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  evaluation,
  history,
  isFullscreen,
  onToggleFullscreen,
  onBackDashboard,
  onRetryTryOut,
  onReviewQuestion,
  onOpenPracticeReview,
}) => {
  const scorePercent = Math.max(
    0,
    Math.min(100, ((evaluation.score - 200) / 600) * 100)
  );

  // SVG line chart coordinates for attempt history
  const chartW = 560;
  const chartH = 180;
  const padX = 44;
  const padY = 24;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padY * 2;

  const historyPoints = history.map((item, idx) => {
    const x =
      history.length === 1
        ? padX + innerW / 2
        : padX + (idx / (history.length - 1)) * innerW;
    const y = padY + (1 - (item.score - 200) / 600) * innerH;
    return { x, y, item, label: `S${idx + 1}` };
  });

  const linePath = historyPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#050B18]/94 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackDashboard}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 cursor-pointer"
            >
              <Home className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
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

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 space-y-8 animate-enter">
        {/* Hero Score Card */}
        <section className="neon-beam-frame">
          <div className="neon-beam-inner p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <Award className="h-4 w-4 shrink-0" />
                  HASIL EVALUASI TRY OUT SNBT 2027
                </p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-mono-tabular text-6xl font-bold tracking-tight text-white sm:text-7xl">
                    {evaluation.score}
                  </span>
                  <span className="text-sm text-slate-400 font-mono-tabular">/ 800</span>
                </div>
                <p className="mt-2 font-display text-xl font-bold text-cyan-300">
                  Kategori: {evaluation.category}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {evaluation.categorySummary}
                </p>

                {/* Score Range Bar 200-800 */}
                <div className="mt-5">
                  <div className="flex justify-between font-mono-tabular text-[11px] text-slate-400">
                    <span>200</span>
                    <span>500</span>
                    <span>800</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-400 transition-all duration-500"
                      style={{ width: `${scorePercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
                <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
                  <p className="text-xs text-slate-400">Benar</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-emerald-300">
                    {evaluation.correctCount}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
                  <p className="text-xs text-slate-400">Salah</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-rose-300">
                    {evaluation.wrongCount}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
                  <p className="text-xs text-slate-400">Tidak Dijawab</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-slate-300">
                    {evaluation.unansweredCount}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
                  <p className="text-xs text-slate-400">Akurasi</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-cyan-300">
                    {evaluation.accuracyPercent}%
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-4 rounded-xl bg-slate-900/60 p-4 border border-slate-800/80">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-xs text-slate-300">
                    <span>Estimasi Kemampuan (θ): <strong className="text-white">{evaluation.theta.toFixed(2)}</strong></span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span>Galat Baku (SE): <strong className="text-white">{evaluation.standardError.toFixed(2)}</strong></span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {evaluation.modelNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
              <button
                type="button"
                onClick={onOpenPracticeReview}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-bold text-white transition-all hover:from-cyan-400 hover:to-blue-500 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>TINJAU PEMBAHASAN</span>
              </button>
              <button
                type="button"
                onClick={() => onReviewQuestion(1)}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-emerald-400/50 bg-emerald-500/12 px-5 py-3 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Pembahasan Nomor 1</span>
              </button>
              <button
                type="button"
                onClick={onRetryTryOut}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-amber-400/50 bg-amber-500/12 px-5 py-3 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-500/20 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>ULANGI TRY OUT</span>
              </button>
            </div>
          </div>
        </section>

        {/* Per-Stimulus Bar Chart */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-[#0A1529] p-6 lg:col-span-7">
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-white">
              <Target className="h-5 w-5 text-cyan-300" />
              Performa per Kelompok Stimulus
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Persentase ketepatan jawaban pada masing-masing teks bacaan (5 soal per teks).
            </p>

            <div className="mt-5 space-y-4">
              {evaluation.perStimulus.map((st) => (
                <div key={st.stimulusId}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-100">
                      {st.label} — {st.title}
                    </span>
                    <span className="font-mono-tabular text-cyan-300 font-semibold">
                      {st.correct}/{st.total} ({st.accuracy}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        st.accuracy >= 80
                          ? 'bg-emerald-400'
                          : st.accuracy >= 60
                            ? 'bg-cyan-400'
                            : 'bg-amber-400'
                      }`}
                      style={{ width: `${st.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="rounded-2xl border border-slate-800 bg-[#0A1529] p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-white">
              Rekomendasi Peningkatan Belajar
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-300">
              {evaluation.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1 font-mono-tabular text-xs font-bold text-amber-300 shrink-0">
                    {i + 1}.
                  </span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Attempt Trend SVG Line Chart */}
        {history.length > 0 && (
          <section className="rounded-2xl border border-slate-800 bg-[#0A1529] p-6">
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-white">
              <TrendingUp className="h-5 w-5 text-amber-300" />
              Grafik Perkembangan Skor IRT
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Riwayat {history.length} sesi try out yang tersimpan di perangkat Anda.
            </p>
            <div className="mt-5 overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full max-w-2xl h-auto"
                role="img"
                aria-label="Grafik garis perkembangan skor IRT dari sesi ke sesi"
              >
                {/* Gridlines 200, 500, 800 */}
                {[200, 400, 600, 800].map((val) => {
                  const y = padY + (1 - (val - 200) / 600) * innerH;
                  return (
                    <g key={val}>
                      <line
                        x1={padX}
                        y1={y}
                        x2={chartW - padX}
                        y2={y}
                        stroke="rgba(148,163,184,0.2)"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={padX - 10}
                        y={y + 4}
                        textAnchor="end"
                        fill="#94a3b8"
                        fontSize="11"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Line */}
                {historyPoints.length > 1 && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Points */}
                {historyPoints.map((pt) => (
                  <g key={pt.item.id}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="5"
                      fill="#fbbf24"
                      stroke="#050B18"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 10}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {pt.item.score}
                    </text>
                    <text
                      x={pt.x}
                      y={chartH - 6}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-800/80 py-4 px-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <span>{PAGE_MOTIVATIONS.RESULTS}</span>
          <span className="font-medium text-slate-500 whitespace-nowrap shrink-0">
            {APP_BRAND_IDENTITY} · SNBT 2027
          </span>
        </div>
      </footer>
    </div>
  );
};
