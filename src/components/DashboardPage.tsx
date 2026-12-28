import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Home,
  Maximize2,
  Minimize2,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import {
  APP_BRAND_IDENTITY,
  APP_TITLE_LINE1,
  APP_TITLE_LINE2,
  DASHBOARD_BANNER_IMAGE,
  HEADER_IDENTITY,
  PAGE_MOTIVATIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
} from '../data/examData';
import type { ExamProgressState } from '../types/exam';

interface DashboardPageProps {
  progress: ExamProgressState;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onGoCover: () => void;
  onStartPractice: (slideIndex?: number) => void;
  onStartTryOut: () => void;
  onOpenResults: () => void;
  onRequestReset: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  isFullscreen,
  onToggleFullscreen,
  onGoCover,
  onStartPractice,
  onStartTryOut,
  onOpenResults,
  onRequestReset,
}) => {
  const [bannerError, setBannerError] = useState(false);

  const answeredCount = Object.keys(progress.answers).length;
  const percentDone = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);
  const revealedCount = progress.revealedExplanations.length;
  const bestScore =
    progress.history.length > 0
      ? Math.max(...progress.history.map((h) => h.score))
      : null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Consistent Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#050B18]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onGoCover}
            className="flex items-center gap-2 text-left font-display text-xs font-bold tracking-wide text-amber-300 transition-colors hover:text-amber-200 sm:text-sm truncate cursor-pointer"
          >
            <Home className="h-4 w-4 shrink-0 text-cyan-300" />
            <span className="truncate">{HEADER_IDENTITY}</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">RESET PROGRES</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span className="hidden md:inline">{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 space-y-10 animate-enter">
        {/* Identity Banner */}
        <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0A1529]">
          {!bannerError && (
            <img
              src={DASHBOARD_BANNER_IMAGE}
              alt="Meja belajar arsitektural dengan prisma kaca bercahaya biru cyan dan emas"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B18] via-[#071329]/92 to-[#071329]/55" />

          <div className="relative p-6 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-300">
              DASHBOARD UTAMA · SNBT 2027
            </p>
            <h1 className="font-display mt-2 text-2xl font-extrabold text-white sm:text-4xl">
              {APP_TITLE_LINE1}
            </h1>
            <p className="font-display text-xl font-bold text-amber-300 sm:text-2xl">
              {APP_TITLE_LINE2}
            </p>

            {/* Unboxed Key Figures */}
            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-slate-700/60 pt-6 sm:grid-cols-4">
              <div>
                <p className="text-xs text-slate-400">Total Soal</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-white">
                  {TOTAL_QUESTIONS}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Sudah Dijawab</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-cyan-300">
                  {answeredCount} / {TOTAL_QUESTIONS}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Progres Latihan</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-emerald-300">
                  {percentDone}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Skor IRT Terbaik</p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-amber-300">
                  {bestScore !== null ? bestScore : '—'}
                </p>
              </div>
            </div>

            {/* Clean Progress Bar */}
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                style={{ width: `${percentDone}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {revealedCount} pembahasan telah dibuka · {progress.history.length} riwayat try out tersimpan di perangkat ini.
            </p>
          </div>
        </section>

        {/* Mode Selection Cards */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="neon-beam-frame--question">
            <div className="neon-beam-inner--question flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold text-cyan-300">Belajar Bertahap</p>
                <h2 className="font-display mt-1.5 text-2xl font-bold text-white">
                  MODE LATIHAN
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Kerjakan 30 soal tanpa tekanan waktu. Anda dapat langsung membuka panel
                  pembahasan formal dan cara cepat, memeriksa jawaban benar/salah, mengulang soal,
                  serta mendengarkan narasi audio kapan saja.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartPractice(progress.currentSlideIndex)}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-bold text-white transition-all hover:from-cyan-400 hover:to-blue-500 cursor-pointer"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>{answeredCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartPractice(0)}
                  className="text-xs font-semibold text-slate-300 transition-colors hover:text-cyan-200 cursor-pointer"
                >
                  Mulai dari Teks 1
                </button>
              </div>
            </div>
          </div>

          <div className="neon-beam-frame">
            <div className="neon-beam-inner flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold text-amber-300">Simulasi Ujian Resmi · 42,5 Menit</p>
                <h2 className="font-display mt-1.5 text-2xl font-bold text-white">
                  MODE TRY OUT SNBT 2027
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Simulasi penuh mengikuti urutan asli naskah PDF dengan penghitung waktu mundur,
                  navigasi 30 nomor soal, penanda ragu-ragu, dan kunci pembahasan tersembunyi hingga
                  ujian selesai. Skor akhir diestimasi dengan model IRT 2PL (200–800).
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onStartTryOut}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-sm font-bold text-slate-950 transition-all hover:from-amber-400 hover:to-amber-500 cursor-pointer"
                >
                  <Clock className="h-4 w-4" />
                  <span>
                    {progress.tryoutStarted && !progress.tryoutCompleted
                      ? 'LANJUTKAN TRY OUT'
                      : 'MULAI TRY OUT'}
                  </span>
                </button>
                {progress.history.length > 0 && (
                  <button
                    type="button"
                    onClick={onOpenResults}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 transition-colors hover:text-white cursor-pointer"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>Lihat Hasil Terakhir</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Daftar 6 Stimulus Bersama */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Struktur 6 Kelompok Stimulus Bersama
              </h2>
              <p className="text-xs text-slate-400">
                Setiap stimulus ditampilkan utuh dalam satu slide bersama lima soal terkait sesuai urutan asli PDF.
              </p>
            </div>
          </div>

          <div className="mt-4 divide-y divide-slate-800/80">
            {STIMULUS_GROUPS.map((group, idx) => {
              const groupAnswered = group.questions.filter(
                (q) => Boolean(progress.answers[q.number])
              ).length;
              return (
                <div
                  key={group.id}
                  className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-tabular">
                      <span className="font-semibold text-cyan-300">{group.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>{group.questionRangeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{group.subtitle}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-mono-tabular text-xs font-medium text-slate-300">
                      {groupAnswered}/{group.questions.length} terjawab
                    </span>
                    <button
                      type="button"
                      onClick={() => onStartPractice(idx)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-400/50 hover:text-white cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Buka Slide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Riwayat Skor Try Out */}
        {progress.history.length > 0 && (
          <section className="rounded-2xl border border-slate-800 bg-[#0A1529] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">
                Riwayat Estimasi Skor IRT Try Out
              </h2>
              <span className="text-xs text-slate-400">
                Parameter simulasi · Rentang 200–800
              </span>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="py-2.5 pr-4 font-medium">Percobaan</th>
                    <th className="py-2.5 pr-4 font-medium">Skor IRT</th>
                    <th className="py-2.5 pr-4 font-medium">Benar / Salah / Kosong</th>
                    <th className="py-2.5 pr-4 font-medium">Akurasi</th>
                    <th className="py-2.5 font-medium">Kategori</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono-tabular">
                  {progress.history
                    .slice()
                    .reverse()
                    .map((entry, idx) => (
                      <tr key={entry.id}>
                        <td className="py-3 pr-4 text-xs text-slate-300 font-sans">
                          Sesi {progress.history.length - idx} ·{' '}
                          {new Date(entry.completedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="py-3 pr-4 font-bold text-amber-300">{entry.score}</td>
                        <td className="py-3 pr-4 text-slate-200">
                          {entry.correctCount} / {entry.wrongCount} / {entry.unansweredCount}
                        </td>
                        <td className="py-3 pr-4 text-cyan-300">{entry.accuracyPercent}%</td>
                        <td className="py-3 text-xs font-semibold text-emerald-300 font-sans">
                          {entry.category}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-800/80 py-4 px-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <span>{PAGE_MOTIVATIONS.DASHBOARD}</span>
          <span className="font-medium text-slate-500 whitespace-nowrap shrink-0">
            {APP_BRAND_IDENTITY} · SNBT 2027
          </span>
        </div>
      </footer>
    </div>
  );
};
