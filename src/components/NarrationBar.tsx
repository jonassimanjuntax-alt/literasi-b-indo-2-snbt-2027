import React from 'react';
import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { NarrationStatus } from '../utils/narration';

interface NarrationBarProps {
  controlId: string;
  label: string;
  activeId: string;
  status: NarrationStatus;
  supported: boolean;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRepeat: () => void;
  compact?: boolean;
}

export const NarrationBar: React.FC<NarrationBarProps> = ({
  controlId,
  label,
  activeId,
  status,
  supported,
  onPlay,
  onPause,
  onResume,
  onStop,
  onRepeat,
  compact = false,
}) => {
  const isThisActive = activeId === controlId && (status === 'speaking' || status === 'paused');
  const isSpeaking = isThisActive && status === 'speaking';
  const isPaused = isThisActive && status === 'paused';

  if (!supported) {
    return (
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-500" />
        <span>Narator suara tidak tersedia di peramban ini (teks tetap dapat digunakan normal).</span>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? 'text-xs' : 'text-xs sm:text-sm'
      }`}
      role="group"
      aria-label={`Kontrol narator ${label}`}
    >
      {!isThisActive ? (
        <button
          type="button"
          onClick={onPlay}
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20 hover:text-white cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          <span>PUTAR NARASI</span>
        </button>
      ) : (
        <>
          {isSpeaking && (
            <button
              type="button"
              onClick={onPause}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25 cursor-pointer"
            >
              <Pause className="h-3.5 w-3.5" />
              <span>PAUSE</span>
            </button>
          )}
          {isPaused && (
            <button
              type="button"
              onClick={onResume}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
              <span>LANJUTKAN</span>
            </button>
          )}
          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 cursor-pointer"
          >
            <Square className="h-3.5 w-3.5" />
            <span>BERHENTI</span>
          </button>
          <button
            type="button"
            onClick={onRepeat}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-600/80 bg-slate-800/70 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-700/80 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>ULANGI</span>
          </button>
        </>
      )}

      {!compact && (
        <span className="text-xs text-slate-400">
          {isSpeaking
            ? 'Sedang membacakan...'
            : isPaused
              ? 'Narasi dijeda'
              : label}
        </span>
      )}
    </div>
  );
};
