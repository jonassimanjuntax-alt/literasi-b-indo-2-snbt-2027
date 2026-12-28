import React, { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Maximize2, Minimize2, PlayCircle } from 'lucide-react';
import {
  APP_BRAND_IDENTITY,
  APP_PROGRAM_LABEL,
  APP_TITLE_LINE1,
  APP_TITLE_LINE2,
  COVER_HERO_IMAGE,
  PAGE_MOTIVATIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
} from '../data/examData';

interface CoverPageProps {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStartPractice: () => void;
  onStartTryOut: () => void;
  onOpenDashboard: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({
  isFullscreen,
  onToggleFullscreen,
  onStartPractice,
  onStartTryOut,
  onOpenDashboard,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal top strip */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <span className="font-display text-sm font-bold tracking-wide text-amber-300 whitespace-nowrap shrink-0">
          {APP_BRAND_IDENTITY}
        </span>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenDashboard}
            className="text-xs font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dashboard
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Keluar Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Cover Hero */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-8 sm:px-8 lg:py-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity & CTAs */}
          <div className="animate-enter lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-300 sm:text-sm">
              {APP_PROGRAM_LABEL}
            </p>

            <h1 className="font-display mt-4 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.45rem]">
              <span className="block">{APP_TITLE_LINE1}</span>
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                {APP_TITLE_LINE2}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              Platform persiapan ujian nasional interaktif yang memuat{' '}
              <strong className="font-semibold text-white">{TOTAL_QUESTIONS} soal kontekstual baru</strong>{' '}
              dalam {STIMULUS_GROUPS.length} kelompok teks bacaan utuh, lengkap dengan pembahasan formal,
              strategi cara cepat, narator suara dwibahasa, serta simulasi penilaian IRT 200–800.
            </p>

            {/* Unboxed Metadata Row */}
            <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-300 sm:text-[13px] font-mono-tabular">
              <span className="whitespace-nowrap">{TOTAL_QUESTIONS} Soal PG</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="whitespace-nowrap">{STIMULUS_GROUPS.length} Stimulus Bersama</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="whitespace-nowrap">42,5 Menit</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="whitespace-nowrap">IRT 200–800</span>
            </div>

            {/* Dual Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-950/50 transition-all hover:from-cyan-400 hover:to-blue-500 active:scale-[0.99] cursor-pointer"
              >
                <PlayCircle className="h-4.5 w-4.5" />
                <span>MULAI BELAJAR</span>
              </button>
              <button
                type="button"
                onClick={onStartTryOut}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-amber-400/50 bg-amber-500/10 px-7 py-3.5 text-sm font-bold text-amber-200 transition-all hover:border-amber-300 hover:bg-amber-500/20 hover:text-amber-100 active:scale-[0.99] cursor-pointer"
              >
                <Clock className="h-4.5 w-4.5" />
                <span>MULAI TRY OUT</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Hero Illustration */}
          <div className="relative lg:col-span-6">
            <div
              className="cover-aura pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/25 via-cyan-400/15 to-amber-400/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="neon-beam-frame animate-float-slow">
              <div className="neon-beam-inner overflow-hidden">
                {!imageError ? (
                  <img
                    src={COVER_HERO_IMAGE}
                    alt="Ilustrasi literasi futuristik buku terbuka dengan aliran cahaya biru elektrik, lensa penalaran, dan jaringan emas"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B162C] via-[#0F2448] to-[#081326] p-8 text-center">
                    <BookOpen className="h-16 w-16 text-cyan-300" />
                    <p className="mt-4 font-display text-lg font-bold text-white">
                      {APP_BRAND_IDENTITY}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">{APP_PROGRAM_LABEL}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-4 px-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <span>{PAGE_MOTIVATIONS.COVER}</span>
          <span className="font-medium text-slate-500 whitespace-nowrap shrink-0">
            {APP_BRAND_IDENTITY} · SNBT 2027
          </span>
        </div>
      </footer>
    </div>
  );
};
