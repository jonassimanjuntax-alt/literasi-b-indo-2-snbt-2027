export type NarrationStatus = 'idle' | 'speaking' | 'paused' | 'unsupported';

interface SpeechSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

/**
 * Membersihkan simbol markdown/teknis agar pelafalan TTS alami dan tidak membaca tanda bintang.
 */
export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`(.*?)`/g, '$1')
    .replace(/[_~#]/g, ' ')
    .replace(/\s*\|\s*/g, ', ')
    .replace(/\s+s\.d\.\s+/gi, ' sampai dengan ')
    .replace(/\s+\/\s+/g, ' atau ')
    .replace(/\((\d+)\)/g, 'nomor $1, ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Memisahkan segmen berbahasa Indonesia dan istilah/kutipan berbahasa Inggris
 * sederhana agar browser memilih suara yang paling cocok bila tersedia.
 */
function splitBilingualSegments(text: string): SpeechSegment[] {
  const englishPatterns = [
    /\b(?:micro-credential|hybrid university|deep-sea|cloud computing|digital twin|bioluminescence|luciferin|luciferase|blue economy|circular economy|green corridor|open-source|peer-review|fast-track|critical thinking)\b/gi,
  ];

  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) return [];

  // Gunakan pemisahan ringan hanya jika terdapat frasa Inggris dalam tanda kutip ganda
  const quoteRegex = /"([^"]{3,80})"/g;
  const englishHints = /\b(the|and|of|to|in|for|with|from|system|network|cloud|data|future|digital|university|energy|deep|ocean)\b/i;

  const segments: SpeechSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = quoteRegex.exec(cleaned)) !== null) {
    const inside = match[1];
    const isLikelyEnglish =
      englishHints.test(inside) && !/\b(dan|yang|di|ke|dari|untuk|dengan|adalah|pada|tidak)\b/i.test(inside);

    if (isLikelyEnglish) {
      if (match.index > lastIndex) {
        segments.push({ text: cleaned.slice(lastIndex, match.index).trim(), lang: 'id-ID' });
      }
      segments.push({ text: inside.trim(), lang: 'en-US' });
      lastIndex = match.index + match[0].length;
    }
  }

  if (lastIndex < cleaned.length) {
    const tail = cleaned.slice(lastIndex).trim();
    if (tail) {
      // Pastikan pattern kosong tidak memicu warning lint
      void englishPatterns;
      segments.push({ text: tail, lang: 'id-ID' });
    }
  }

  return segments.filter((s) => s.text.length > 0);
}

function pickVoice(lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const targetPrefix = lang === 'id-ID' ? 'id' : 'en';
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;

  const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
  if (prefixMatch) return prefixMatch;

  return voices.find((v) => v.default) || voices[0] || null;
}

class NarrationController {
  private currentText = '';
  private currentId = '';
  private queue: SpeechSegment[] = [];
  private listener: ((status: NarrationStatus, activeId: string) => void) | null = null;
  private isPausedFlag = false;
  private sessionToken = 0;

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  }

  subscribe(cb: (status: NarrationStatus, activeId: string) => void): () => void {
    this.listener = cb;
    return () => {
      if (this.listener === cb) this.listener = null;
    };
  }

  private emit(status: NarrationStatus, id = this.currentId): void {
    this.listener?.(status, id);
  }

  play(text: string, id: string): void {
    if (!this.isSupported()) {
      this.emit('unsupported', id);
      return;
    }

    this.stop();
    this.sessionToken += 1;
    const token = this.sessionToken;

    this.currentText = text;
    this.currentId = id;
    this.isPausedFlag = false;
    this.queue = splitBilingualSegments(text);

    if (this.queue.length === 0) {
      this.emit('idle', '');
      return;
    }

    this.emit('speaking', id);
    this.speakNext(token);
  }

  private speakNext(token: number): void {
    if (token !== this.sessionToken || !this.isSupported()) return;
    if (this.queue.length === 0) {
      this.isPausedFlag = false;
      this.emit('idle', '');
      return;
    }

    const segment = this.queue.shift()!;
    const utterance = new SpeechSynthesisUtterance(segment.text);
    utterance.lang = segment.lang;
    utterance.rate = segment.lang === 'id-ID' ? 0.96 : 0.95;
    utterance.pitch = 1.0;

    const chosenVoice = pickVoice(segment.lang);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    utterance.onend = () => {
      if (token === this.sessionToken && !this.isPausedFlag) {
        this.speakNext(token);
      }
    };

    utterance.onerror = () => {
      if (token === this.sessionToken) {
        this.emit('idle', '');
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  pause(): void {
    if (!this.isSupported()) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      this.isPausedFlag = true;
      this.emit('paused', this.currentId);
    }
  }

  resume(): void {
    if (!this.isSupported()) return;
    if (window.speechSynthesis.paused || this.isPausedFlag) {
      window.speechSynthesis.resume();
      this.isPausedFlag = false;
      this.emit('speaking', this.currentId);
    }
  }

  stop(): void {
    this.sessionToken += 1;
    this.queue = [];
    this.isPausedFlag = false;
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    this.emit('idle', '');
  }

  repeat(): void {
    if (this.currentText && this.currentId) {
      this.play(this.currentText, this.currentId);
    }
  }
}

export const narrator = new NarrationController();
