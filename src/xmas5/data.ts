/**
 * "Top 5 Companies That Earn the Most During the Christmas Quarter" — roteiro
 * fornecido pelo usuário (engenharia de retenção: gancho com open loop,
 * escalada rápida, falso clímax no #2, payoff + loop de volta ao gancho no #1).
 * Narração em inglês (padrão do canal). Ver roteiro-top5-faturamento-natal.md
 * para fontes e ressalvas sobre estimativas.
 */
export const FPS = 30;

export type Word = { text: string; start: number; end: number };

export type Item = {
  n: number;
  key: string;
  name: string;
  logo: string;
  stat: string;
  /** se definido, anima contagem de 0 até este valor (formata com `decimals`) */
  statValue?: number;
  decimals?: number;
  statLabel: string;
  hookTag: string;
  words: Word[];
  audio: string;
  sec: number;
  /** marca o momento de "virada" (ex.: #2 destronado) para efeitos extras */
  tension?: boolean;
};

export const HOOK_WORDS: Word[] = [{ text: "One", start: 0.0, end: 0.48 }, { text: "company", start: 0.48, end: 0.82 }, { text: "makes", start: 0.82, end: 1.22 }, { text: "over", start: 1.22, end: 1.58 }, { text: "$2", start: 1.58, end: 2.06 }, { text: "billion", start: 2.06, end: 2.44 }, { text: "a", start: 2.44, end: 2.9 }, { text: "day", start: 2.9, end: 3.1 }, { text: "at", start: 3.1, end: 3.32 }, { text: "Christmas,", start: 3.32, end: 3.72 }, { text: "and", start: 3.76, end: 4.98 }, { text: "it's", start: 4.98, end: 5.18 }, { text: "not", start: 5.18, end: 5.36 }, { text: "the", start: 5.36, end: 5.52 }, { text: "one", start: 5.52, end: 5.68 }, { text: "you're", start: 5.68, end: 5.94 }, { text: "thinking", start: 5.94, end: 6.14 }, { text: "of.", start: 6.14, end: 6.58 }, { text: "Here", start: 6.98, end: 7.16 }, { text: "are", start: 7.16, end: 7.34 }, { text: "the", start: 7.34, end: 7.52 }, { text: "five", start: 7.52, end: 7.9 }, { text: "giants", start: 7.9, end: 8.48 }, { text: "ruling", start: 8.48, end: 8.9 }, { text: "the", start: 8.9, end: 9.2 }, { text: "holidays,", start: 9.2, end: 9.64 }, { text: "because", start: 10.3, end: 10.7 }, { text: "number", start: 10.7, end: 10.96 }, { text: "one", start: 10.96, end: 11.44 }, { text: "just", start: 11.44, end: 11.76 }, { text: "ended", start: 11.76, end: 12.08 }, { text: "a", start: 12.08, end: 12.32 }, { text: "decade-long", start: 12.32, end: 13.06 }, { text: "reign.", start: 13.06, end: 13.44 }];

export const R5_WORDS: Word[] = [{ text: "Number", start: 0.0, end: 0.56 }, { text: "five,", start: 0.56, end: 1.08 }, { text: "Costco.", start: 1.84, end: 2.08 }, { text: "Unlike", start: 3.24, end: 3.46 }, { text: "any", start: 3.46, end: 3.76 }, { text: "other", start: 3.76, end: 4.04 }, { text: "store,", start: 4.04, end: 4.42 }, { text: "you", start: 5.14, end: 5.3 }, { text: "have", start: 5.3, end: 5.5 }, { text: "to", start: 5.5, end: 5.68 }, { text: "pay", start: 5.68, end: 6.04 }, { text: "just", start: 6.04, end: 6.74 }, { text: "to", start: 6.74, end: 6.98 }, { text: "walk", start: 6.98, end: 7.2 }, { text: "in", start: 7.2, end: 7.6 }, { text: "and", start: 7.6, end: 7.96 }, { text: "they", start: 8.48, end: 8.64 }, { text: "still", start: 8.64, end: 8.94 }, { text: "rake", start: 8.94, end: 9.32 }, { text: "in", start: 9.32, end: 9.68 }, { text: "tens", start: 9.68, end: 10.0 }, { text: "of", start: 10.0, end: 10.38 }, { text: "billions", start: 10.38, end: 10.84 }, { text: "during", start: 10.84, end: 11.8 }, { text: "the", start: 11.8, end: 12.04 }, { text: "holidays", start: 12.04, end: 12.44 }, { text: "alone.", start: 12.44, end: 12.86 }];

export const R4_WORDS: Word[] = [{ text: "Number", start: 0.0, end: 0.58 }, { text: "4.", start: 0.58, end: 0.9 }, { text: "A", start: 1.44, end: 1.59 }, { text: "company", start: 1.44, end: 1.7 }, { text: "you've", start: 1.7, end: 2.16 }, { text: "probably", start: 2.16, end: 2.4 }, { text: "never", start: 2.4, end: 2.74 }, { text: "heard", start: 2.74, end: 3.08 }, { text: "of,", start: 3.08, end: 3.42 }, { text: "Schwarz", start: 3.92, end: 4.02 }, { text: "Group.", start: 4.02, end: 4.46 }, { text: "They", start: 5.12, end: 5.38 }, { text: "own", start: 5.38, end: 5.66 }, { text: "Lidl", start: 5.66, end: 6.16 }, { text: "supermarkets", start: 6.16, end: 6.64 }, { text: "and", start: 7.18, end: 7.64 }, { text: "control", start: 7.64, end: 8.12 }, { text: "half", start: 8.12, end: 8.7 }, { text: "of", start: 8.7, end: 8.94 }, { text: "Europe's", start: 8.94, end: 9.5 }, { text: "Christmas", start: 9.5, end: 9.72 }, { text: "dinner", start: 9.72, end: 10.04 }, { text: "table.", start: 10.04, end: 10.5 }];

export const R3_WORDS: Word[] = [{ text: "Number", start: 0.0, end: 0.38 }, { text: "three,", start: 0.38, end: 0.8 }, { text: "Apple.", start: 2.0, end: 2.15 }, { text: "While", start: 2.38, end: 2.42 }, { text: "everyone", start: 2.42, end: 2.82 }, { text: "else", start: 2.82, end: 3.1 }, { text: "sells", start: 3.1, end: 3.46 }, { text: "food", start: 3.46, end: 3.82 }, { text: "and", start: 3.82, end: 4.06 }, { text: "clothes,", start: 4.06, end: 4.52 }, { text: "they", start: 5.02, end: 5.18 }, { text: "make", start: 5.18, end: 5.4 }, { text: "over", start: 5.4, end: 5.76 }, { text: "$140", start: 5.76, end: 6.76 }, { text: "billion", start: 6.76, end: 7.26 }, { text: "in", start: 7.26, end: 8.46 }, { text: "90", start: 8.46, end: 8.98 }, { text: "days,", start: 8.98, end: 9.58 }, { text: "basically", start: 10.18, end: 10.46 }, { text: "just", start: 10.46, end: 10.84 }, { text: "from", start: 10.84, end: 11.14 }, { text: "gifted", start: 11.14, end: 11.44 }, { text: "iPhones", start: 11.44, end: 12.08 }, { text: "and", start: 12.08, end: 12.4 }, { text: "AirPods.", start: 12.4, end: 12.88 }];

export const R2_WORDS: Word[] = [{ text: "In", start: 0.0, end: 0.2 }, { text: "second", start: 0.2, end: 0.52 }, { text: "place,", start: 0.52, end: 1.04 }, { text: "Walmart,", start: 2.14, end: 2.44 }, { text: "with", start: 3.32, end: 3.52 }, { text: "a", start: 3.52, end: 3.64 }, { text: "staggering", start: 3.64, end: 4.18 }, { text: "$190", start: 4.18, end: 5.22 }, { text: "billion,", start: 5.22, end: 5.84 }, { text: "they", start: 6.9, end: 7.48 }, { text: "ruled", start: 7.48, end: 7.84 }, { text: "unchallenged", start: 7.84, end: 8.78 }, { text: "for", start: 8.78, end: 9.14 }, { text: "over", start: 9.14, end: 9.4 }, { text: "a", start: 9.4, end: 9.58 }, { text: "decade", start: 9.58, end: 10.02 }, { text: "until", start: 10.02, end: 11.12 }, { text: "they", start: 11.12, end: 11.34 }, { text: "lost", start: 11.34, end: 11.56 }, { text: "the", start: 11.56, end: 11.84 }, { text: "crown", start: 11.84, end: 12.14 }, { text: "to", start: 12.14, end: 12.86 }, { text: "a", start: 12.86, end: 13.0 }, { text: "company", start: 13.0, end: 13.34 }, { text: "that", start: 13.34, end: 14.0 }, { text: "barely", start: 14.0, end: 14.36 }, { text: "has", start: 14.36, end: 14.74 }, { text: "any", start: 14.74, end: 15.04 }, { text: "physical", start: 15.04, end: 15.46 }, { text: "store.", start: 15.46, end: 15.84 }];

export const R1_WORDS: Word[] = [{ text: "Number", start: 0.0, end: 0.22 }, { text: "one,", start: 0.22, end: 0.6 }, { text: "Amazon,", start: 1.5, end: 1.58 }, { text: "hitting", start: 2.22, end: 2.48 }, { text: "$213", start: 2.48, end: 3.4 }, { text: "billion", start: 3.4, end: 4.18 }, { text: "in", start: 4.18, end: 5.06 }, { text: "the", start: 5.06, end: 5.2 }, { text: "holiday", start: 5.2, end: 5.52 }, { text: "quarter.", start: 5.52, end: 6.02 }, { text: "That's", start: 6.72, end: 7.02 }, { text: "enough", start: 7.02, end: 7.24 }, { text: "packages", start: 7.24, end: 7.7 }, { text: "leaving", start: 7.7, end: 8.1 }, { text: "warehouses", start: 8.1, end: 8.64 }, { text: "to", start: 8.64, end: 9.04 }, { text: "pump", start: 9.04, end: 9.22 }, { text: "nearly", start: 9.22, end: 9.52 }, { text: "$2.3", start: 9.52, end: 10.42 }, { text: "billion", start: 10.42, end: 10.88 }, { text: "into", start: 10.88, end: 11.58 }, { text: "their", start: 11.58, end: 11.84 }, { text: "registers", start: 11.84, end: 12.28 }, { text: "every", start: 12.28, end: 12.88 }, { text: "single", start: 12.88, end: 13.18 }, { text: "day,", start: 13.18, end: 13.56 }, { text: "which", start: 13.74, end: 13.9 }, { text: "is", start: 13.9, end: 14.12 }, { text: "exactly", start: 14.12, end: 14.54 }, { text: "why", start: 14.54, end: 14.98 }, { text: "one", start: 14.98, end: 15.26 }, { text: "company", start: 15.26, end: 15.7 }, { text: "makes", start: 15.7, end: 16.38 }, { text: "over", start: 16.38, end: 16.72 }, { text: "$2", start: 16.72, end: 17.2 }, { text: "billion.", start: 17.2, end: 17.62 }];

export const ITEMS: Item[] = [
  {
    n: 5, key: "costco", name: "Costco", logo: "assets/xmas5/costco.svg",
    stat: "$69.6B", statValue: 69.6, decimals: 1, statLabel: "FISCAL Q2 REVENUE", hookTag: "YOU PAY JUST TO WALK IN",
    words: R5_WORDS, audio: "assets/xmas5/voice/v1.wav", sec: 13,
  },
  {
    n: 4, key: "lidl", name: "Schwarz Group (Lidl)", logo: "assets/xmas5/lidl.svg",
    stat: "$50–55B", statLabel: "HOLIDAY QUARTER (ESTIMATE)", hookTag: "YOU'VE PROBABLY NEVER HEARD OF THEM",
    words: R4_WORDS, audio: "assets/xmas5/voice/v2.wav", sec: 11,
  },
  {
    n: 3, key: "apple", name: "Apple", logo: "assets/xmas5/apple.svg",
    stat: "$143.8B", statValue: 143.8, decimals: 1, statLabel: "FISCAL Q1 REVENUE", hookTag: "JUST FROM GIFTED IPHONES & AIRPODS",
    words: R3_WORDS, audio: "assets/xmas5/voice/v3.wav", sec: 13,
  },
  {
    n: 2, key: "walmart", name: "Walmart", logo: "assets/xmas5/walmart.svg",
    stat: "$190.7B", statValue: 190.7, decimals: 1, statLabel: "Q4 REVENUE", hookTag: "DECADE-LONG REIGN — DETHRONED",
    words: R2_WORDS, audio: "assets/xmas5/voice/v4.wav", sec: 16, tension: true,
  },
  {
    n: 1, key: "amazon", name: "Amazon", logo: "assets/xmas5/amazon.svg",
    stat: "$213.4B", statValue: 213.4, decimals: 1, statLabel: "HOLIDAY QUARTER REVENUE", hookTag: "$2.3B EVERY 24 HOURS",
    words: R1_WORDS, audio: "assets/xmas5/voice/v5.wav", sec: 18,
  },
];

export const HOOK = { words: HOOK_WORDS, audio: "assets/xmas5/voice/v0.wav", sec: 16 };

export const AUDIO_DELAY = 4;
export const TAIL = 12;
export const OUTRO_HOLD = 20;

export const framesFor = (sec: number, last = false) =>
  AUDIO_DELAY + Math.round(sec * FPS) + TAIL + (last ? OUTRO_HOLD : 0);

export const TOTAL_FRAMES_XMAS5 =
  framesFor(HOOK.sec) + ITEMS.reduce((a, it, i) => a + framesFor(it.sec, i === ITEMS.length - 1), 0);
