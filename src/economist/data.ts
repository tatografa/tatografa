/**
 * "What The Economist's 2027 Cover Warns About" — roteiro fornecido pelo
 * usuário, com os 3 pontos ligados aos temas REAIS e verificados da edição
 * "The World Ahead 2027" (editor Tom Standage, capa de Cleon Peterson,
 * divulgada em nov/2026). Ver roteiro-economist-world-ahead-2027.md para fontes.
 */
export const FPS = 30;

/** Uma palavra com o timestamp real da fala (segundos, extraído via faster-whisper). */
export type Word = { text: string; start: number; end: number };

export type Point = {
  n: number;
  key: string;
  title: string;
  /** tema oficial da edição (nome dado pela própria Economist) */
  officialTheme: string;
  icons: string[];
  words: Word[];
  audio: string;
  /** duração real do áudio em segundos (janela pedida ao TTS) */
  sec: number;
};

/** Timestamps por palavra (faster-whisper, modelo small.en) sobre o áudio real gerado. */
export const HOOK_WORDS: Word[] = [{ text: "Every", start: 0.0, end: 0.36 }, { text: "year,", start: 0.36, end: 0.8 }, { text: "the", start: 1.2, end: 1.44 }, { text: "Economist", start: 1.44, end: 1.88 }, { text: "drops", start: 1.88, end: 2.58 }, { text: "a", start: 2.58, end: 2.84 }, { text: "cover", start: 2.84, end: 3.12 }, { text: "full", start: 3.12, end: 3.44 }, { text: "of", start: 3.44, end: 3.62 }, { text: "clues", start: 3.62, end: 3.98 }, { text: "about", start: 3.98, end: 4.36 }, { text: "the", start: 4.36, end: 4.56 }, { text: "future.", start: 4.56, end: 4.98 }, { text: "Here", start: 5.9, end: 6.04 }, { text: "are", start: 6.04, end: 6.2 }, { text: "the", start: 6.2, end: 6.32 }, { text: "biggest", start: 6.32, end: 6.56 }, { text: "predictions", start: 6.56, end: 7.12 }, { text: "for", start: 7.12, end: 7.8 }, { text: "2027.", start: 7.8, end: 8.74 }];

export const P1_WORDS: Word[] = [{ text: "First,", start: 0.0, end: 0.34 }, { text: "AI", start: 0.96, end: 1.11 }, { text: "moves", start: 0.96, end: 1.3 }, { text: "from", start: 1.3, end: 1.64 }, { text: "chatbots", start: 1.64, end: 2.18 }, { text: "to", start: 2.18, end: 2.7 }, { text: "autonomous", start: 2.7, end: 3.18 }, { text: "agents.", start: 3.18, end: 3.74 }, { text: "In", start: 4.04, end: 4.14 }, { text: "2027,", start: 4.14, end: 5.3 }, { text: "companies", start: 5.68, end: 5.86 }, { text: "aren't", start: 5.86, end: 6.28 }, { text: "just", start: 6.28, end: 6.5 }, { text: "testing", start: 6.5, end: 6.96 }, { text: "AI,", start: 6.96, end: 7.34 }, { text: "they're", start: 8.12, end: 8.36 }, { text: "restructuring", start: 8.36, end: 8.84 }, { text: "entire", start: 8.84, end: 9.44 }, { text: "teams", start: 9.44, end: 9.86 }, { text: "around", start: 9.86, end: 10.24 }, { text: "it,", start: 10.24, end: 10.5 }, { text: "which", start: 10.78, end: 10.94 }, { text: "means", start: 10.94, end: 11.2 }, { text: "huge", start: 11.2, end: 11.54 }, { text: "shifts", start: 11.54, end: 11.96 }, { text: "in", start: 11.96, end: 12.2 }, { text: "white-collar", start: 12.2, end: 12.66 }, { text: "jobs", start: 12.66, end: 13.04 }, { text: "and", start: 13.04, end: 13.3 }, { text: "tech", start: 13.3, end: 13.56 }, { text: "demand.", start: 13.56, end: 13.86 }];

export const P2_WORDS: Word[] = [{ text: "Second,", start: 0.0, end: 0.48 }, { text: "watch", start: 1.1, end: 1.28 }, { text: "the", start: 1.28, end: 1.48 }, { text: "global", start: 1.48, end: 1.72 }, { text: "economy.", start: 1.72, end: 2.18 }, { text: "With", start: 2.42, end: 2.48 }, { text: "shifting", start: 2.48, end: 2.84 }, { text: "interest", start: 2.84, end: 3.22 }, { text: "rates", start: 3.22, end: 3.66 }, { text: "and", start: 3.66, end: 3.88 }, { text: "rising", start: 3.88, end: 4.18 }, { text: "debt,", start: 4.18, end: 4.68 }, { text: "investors", start: 5.34, end: 5.46 }, { text: "are", start: 5.46, end: 5.8 }, { text: "watching", start: 5.8, end: 6.06 }, { text: "where", start: 6.06, end: 6.36 }, { text: "capital", start: 6.36, end: 6.74 }, { text: "flows", start: 6.74, end: 7.14 }, { text: "next,", start: 7.14, end: 7.68 }, { text: "especially", start: 8.04, end: 8.38 }, { text: "between", start: 8.38, end: 8.9 }, { text: "US", start: 8.9, end: 9.22 }, { text: "tech,", start: 9.22, end: 9.62 }, { text: "energy", start: 10.08, end: 10.34 }, { text: "and", start: 10.34, end: 11.0 }, { text: "safe", start: 11.0, end: 11.28 }, { text: "haven", start: 11.28, end: 11.6 }, { text: "assets.", start: 11.6, end: 11.86 }];

export const P3_WORDS: Word[] = [{ text: "Third,", start: 0.0, end: 0.38 }, { text: "geopolitics", start: 1.2, end: 1.84 }, { text: "is", start: 1.84, end: 2.18 }, { text: "reshaping", start: 2.18, end: 2.86 }, { text: "business.", start: 2.86, end: 3.32 }, { text: "Trade", start: 3.62, end: 3.74 }, { text: "barriers,", start: 3.74, end: 4.2 }, { text: "chip", start: 4.38, end: 4.52 }, { text: "manufacturing", start: 4.52, end: 5.12 }, { text: "and", start: 5.12, end: 5.72 }, { text: "energy", start: 5.72, end: 6.16 }, { text: "independence", start: 6.16, end: 6.78 }, { text: "are", start: 7.12, end: 7.5 }, { text: "forcing", start: 7.5, end: 7.82 }, { text: "the", start: 7.82, end: 8.08 }, { text: "world's", start: 8.08, end: 8.46 }, { text: "biggest", start: 8.46, end: 8.66 }, { text: "companies", start: 8.66, end: 9.18 }, { text: "to", start: 9.18, end: 9.58 }, { text: "rebuild", start: 9.58, end: 9.96 }, { text: "their", start: 9.96, end: 10.26 }, { text: "supply", start: 10.26, end: 10.6 }, { text: "chain.", start: 10.6, end: 10.92 }];

export const OUTRO_WORDS: Word[] = [{ text: "2027", start: 0.0, end: 0.92 }, { text: "is", start: 0.92, end: 1.74 }, { text: "shaping", start: 1.74, end: 2.1 }, { text: "up", start: 2.1, end: 2.4 }, { text: "to", start: 2.4, end: 2.58 }, { text: "be", start: 2.58, end: 2.72 }, { text: "a", start: 2.72, end: 2.88 }, { text: "massive", start: 2.88, end: 3.22 }, { text: "turning", start: 3.22, end: 3.66 }, { text: "point", start: 3.66, end: 3.98 }, { text: "for", start: 3.98, end: 4.3 }, { text: "business", start: 4.3, end: 4.72 }, { text: "and", start: 4.72, end: 5.12 }, { text: "tech.", start: 5.12, end: 5.46 }, { text: "Which", start: 6.48, end: 6.56 }, { text: "prediction", start: 6.56, end: 7.04 }, { text: "do", start: 7.04, end: 7.38 }, { text: "you", start: 7.38, end: 7.5 }, { text: "think", start: 7.5, end: 7.78 }, { text: "will", start: 7.78, end: 8.3 }, { text: "hit", start: 8.3, end: 8.52 }, { text: "hardest?", start: 8.52, end: 9.02 }, { text: "Drop", start: 9.48, end: 9.6 }, { text: "your", start: 9.6, end: 9.82 }, { text: "thoughts", start: 9.82, end: 10.14 }, { text: "in", start: 10.14, end: 10.48 }, { text: "the", start: 10.48, end: 10.6 }, { text: "comments.", start: 10.6, end: 10.9 }];

export const POINTS: Point[] = [
  {
    n: 1, key: "ai", title: "AI & the Job Market", officialTheme: "A GROWING AI BACKLASH",
    icons: ["robot", "briefcase"],
    words: P1_WORDS,
    audio: "assets/economist/voice/v1.wav", sec: 14,
  },
  {
    n: 2, key: "economy", title: "The Global Economy", officialTheme: "BOND-MARKET STRAIN",
    icons: ["waveform", "coin"],
    words: P2_WORDS,
    audio: "assets/economist/voice/v2.wav", sec: 12,
  },
  {
    n: 3, key: "geo", title: "Geopolitics & Supply Chains", officialTheme: "PERIL FOR TAIWAN",
    icons: ["globe", "ship"],
    words: P3_WORDS,
    audio: "assets/economist/voice/v3.wav", sec: 11,
  },
];

export const HOOK = {
  words: HOOK_WORDS,
  audio: "assets/economist/voice/v0.wav", sec: 9,
};

export const OUTRO = {
  words: OUTRO_WORDS,
  audio: "assets/economist/voice/v4.wav", sec: 12,
};

export const AUDIO_DELAY = 4;
export const TAIL = 12;
export const OUTRO_HOLD = 30;

export const framesFor = (sec: number, last = false) =>
  AUDIO_DELAY + Math.round(sec * FPS) + TAIL + (last ? OUTRO_HOLD : 0);

export const TOTAL_FRAMES_ECONOMIST =
  framesFor(HOOK.sec) + POINTS.reduce((a, p) => a + framesFor(p.sec), 0) + framesFor(OUTRO.sec, true);
