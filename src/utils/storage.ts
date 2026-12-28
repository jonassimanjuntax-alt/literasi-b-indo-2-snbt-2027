import type { ExamProgressState, OptionKey, TryOutHistoryEntry } from '../types/exam';

export const DEFAULT_TRYOUT_SECONDS = 42 * 60 + 30; // 42,5 menit persis seperti PDF
const STORAGE_KEY = 'gacor_mj2_literasi_id_snbt2027_v1';

export function createInitialProgress(): ExamProgressState {
  return {
    answers: {},
    flagged: [],
    revealedExplanations: [],
    currentSlideIndex: 0,
    tryoutRemainingSeconds: DEFAULT_TRYOUT_SECONDS,
    lastMode: 'PRACTICE',
    tryoutStarted: false,
    tryoutCompleted: false,
    history: [],
  };
}

function isValidOption(val: unknown): val is OptionKey {
  return val === 'A' || val === 'B' || val === 'C' || val === 'D' || val === 'E';
}

export function loadProgress(): ExamProgressState {
  const fallback = createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ExamProgressState>;

    const answers: Record<number, OptionKey> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (Number.isInteger(num) && num >= 1 && num <= 30 && isValidOption(v)) {
          answers[num] = v;
        }
      }
    }

    const flagged = Array.isArray(parsed.flagged)
      ? parsed.flagged.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 30)
      : [];

    const revealedExplanations = Array.isArray(parsed.revealedExplanations)
      ? parsed.revealedExplanations.filter(
          (n): n is number => typeof n === 'number' && n >= 1 && n <= 30
        )
      : [];

    const history: TryOutHistoryEntry[] = Array.isArray(parsed.history)
      ? parsed.history.filter(
          (h): h is TryOutHistoryEntry =>
            Boolean(h) &&
            typeof h.id === 'string' &&
            typeof h.score === 'number' &&
            h.score >= 200 &&
            h.score <= 800
        )
      : [];

    const slideIdx =
      typeof parsed.currentSlideIndex === 'number' &&
      parsed.currentSlideIndex >= 0 &&
      parsed.currentSlideIndex <= 5
        ? parsed.currentSlideIndex
        : 0;

    const remaining =
      typeof parsed.tryoutRemainingSeconds === 'number' &&
      parsed.tryoutRemainingSeconds >= 0 &&
      parsed.tryoutRemainingSeconds <= DEFAULT_TRYOUT_SECONDS
        ? parsed.tryoutRemainingSeconds
        : DEFAULT_TRYOUT_SECONDS;

    return {
      answers,
      flagged,
      revealedExplanations,
      currentSlideIndex: slideIdx,
      tryoutRemainingSeconds: remaining,
      lastMode: parsed.lastMode === 'TRYOUT' ? 'TRYOUT' : 'PRACTICE',
      tryoutStarted: Boolean(parsed.tryoutStarted),
      tryoutCompleted: Boolean(parsed.tryoutCompleted),
      history,
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(state: ExamProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan jika penyimpanan browser penuh atau dibatasi
  }
}

export function clearProgress(): ExamProgressState {
  const fresh = createInitialProgress();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Abaikan error penyimpanan
  }
  return fresh;
}
