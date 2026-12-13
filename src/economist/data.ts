/**
 * "What The Economist's 2027 Cover Warns About" — roteiro fornecido pelo
 * usuário, com os 3 pontos ligados aos temas REAIS e verificados da edição
 * "The World Ahead 2027" (editor Tom Standage, capa de Cleon Peterson,
 * divulgada em nov/2026). Ver roteiro-economist-world-ahead-2027.md para fontes.
 */
export const FPS = 30;

export type Point = {
  n: number;
  key: string;
  title: string;
  /** tema oficial da edição (nome dado pela própria Economist) */
  officialTheme: string;
  icons: string[];
  caption: string;
  audio: string;
  /** duração real do áudio em segundos (janela pedida ao TTS) */
  sec: number;
};

export const POINTS: Point[] = [
  {
    n: 1, key: "ai", title: "AI & the Job Market", officialTheme: "A GROWING AI BACKLASH",
    icons: ["robot", "briefcase"],
    caption: "First, AI moves from *chatbots* to autonomous agents. In 2027, companies are *restructuring entire teams* around it.",
    audio: "assets/economist/voice/v1.wav", sec: 14,
  },
  {
    n: 2, key: "economy", title: "The Global Economy", officialTheme: "BOND-MARKET STRAIN",
    icons: ["waveform", "coin"],
    caption: "Second, watch the global economy. Shifting rates and rising *debt* send capital chasing tech, energy, and *safe havens*.",
    audio: "assets/economist/voice/v2.wav", sec: 12,
  },
  {
    n: 3, key: "geo", title: "Geopolitics & Supply Chains", officialTheme: "PERIL FOR TAIWAN",
    icons: ["globe", "ship"],
    caption: "Third, geopolitics reshapes business. Trade barriers and chip supply push companies to *rebuild their supply chains*.",
    audio: "assets/economist/voice/v3.wav", sec: 11,
  },
];

export const HOOK = {
  caption: "Every year, The Economist drops a cover full of clues about the future. Here are the *biggest predictions* for 2027.",
  audio: "assets/economist/voice/v0.wav", sec: 9,
};

export const OUTRO = {
  caption: "2027 is shaping up to be a *massive turning point*. Which prediction hits hardest? Comment below.",
  audio: "assets/economist/voice/v4.wav", sec: 12,
};

export const AUDIO_DELAY = 4;
export const TAIL = 12;
export const OUTRO_HOLD = 30;

export const framesFor = (sec: number, last = false) =>
  AUDIO_DELAY + Math.round(sec * FPS) + TAIL + (last ? OUTRO_HOLD : 0);

export const TOTAL_FRAMES_ECONOMIST =
  framesFor(HOOK.sec) + POINTS.reduce((a, p) => a + framesFor(p.sec), 0) + framesFor(OUTRO.sec, true);
