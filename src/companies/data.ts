/**
 * Top 10 maiores empresas do mundo por valor de mercado — snapshot de ~3–8/dez/2026
 * (Finimpulse 3/dez + CEOWORLD 8/dez; ver roteiro-top10-maiores-empresas.md para fontes e ressalvas).
 * Logos: Wikimedia Commons (arquivos oficiais, domínio público/licença livre) quando disponíveis;
 * TSMC e Saudi Aramco sem arquivo oficial achado → wordmark de texto própria.
 */
export const FPS = 30;

export type Company = {
  rank: number;
  key: string;
  name: string;
  country: string;
  flag: string;
  /** o que a empresa faz, resumido */
  what: string;
  worth: number; // US$ bilhões
  /** "logo" = arquivo oficial em public/assets/companies/<logo>.(svg|png); "text" = wordmark desenhado */
  logoType: "logo" | "text";
  logo: string;
  textColor?: string;
  caption: string;
  audio: string;
};

export const COMPANIES: Company[] = [
  {
    rank: 10, key: "tesla", name: "Tesla", country: "UNITED STATES", flag: "🇺🇸", what: "ELECTRIC CARS", worth: 1580,
    logoType: "logo", logo: "tesla.svg",
    caption: "Number ten: *Tesla*, from Austin, Texas. Elon Musk's electric car company is worth *$1.5 trillion*.",
    audio: "assets/companies/voice/v10.wav",
  },
  {
    rank: 9, key: "meta", name: "Meta", country: "UNITED STATES", flag: "🇺🇸", what: "FACEBOOK · INSTAGRAM · WHATSAPP", worth: 1600,
    logoType: "logo", logo: "meta.svg",
    caption: "Number nine: *Meta*, from California. It owns Facebook, Instagram, and WhatsApp, reaching over *3 billion people*.",
    audio: "assets/companies/voice/v09.wav",
  },
  {
    rank: 8, key: "aramco", name: "Saudi Aramco", country: "SAUDI ARABIA", flag: "🇸🇦", what: "OIL & GAS", worth: 1710,
    logoType: "text", logo: "SAUDI ARAMCO", textColor: "#00A19A",
    caption: "Number eight: *Saudi Aramco*, from Saudi Arabia. One of only *two non-American companies* in this top ten.",
    audio: "assets/companies/voice/v08.wav",
  },
  {
    rank: 7, key: "spacex", name: "SpaceX", country: "UNITED STATES", flag: "🇺🇸", what: "ROCKETS · STARLINK", worth: 1830,
    logoType: "text", logo: "SPACEX", textColor: "#0b0a09",
    caption: "Number seven: *SpaceX*, another Musk company. It just *went public* this year, after decades staying private.",
    audio: "assets/companies/voice/v07.wav",
  },
  {
    rank: 6, key: "tsmc", name: "TSMC", country: "TAIWAN", flag: "🇹🇼", what: "CHIP MANUFACTURING", worth: 1860,
    logoType: "text", logo: "TSMC", textColor: "#E4002B",
    caption: "Number six: *TSMC*, from Taiwan. It makes the chips inside nearly every *iPhone and AI processor*.",
    audio: "assets/companies/voice/v06.wav",
  },
  {
    rank: 5, key: "amazon", name: "Amazon", country: "UNITED STATES", flag: "🇺🇸", what: "E-COMMERCE · CLOUD (AWS)", worth: 2840,
    logoType: "logo", logo: "amazon.svg",
    caption: "Number five: *Amazon*, from Seattle. Started as an online bookstore, now runs the world's *biggest cloud*.",
    audio: "assets/companies/voice/v05.wav",
  },
  {
    rank: 4, key: "microsoft", name: "Microsoft", country: "UNITED STATES", flag: "🇺🇸", what: "WINDOWS · OFFICE · AZURE", worth: 3530,
    logoType: "logo", logo: "microsoft.svg",
    caption: "Number four: *Microsoft*, from Redmond. Built on Windows and Office, now betting big on *artificial intelligence*.",
    audio: "assets/companies/voice/v04.wav",
  },
  {
    rank: 3, key: "alphabet", name: "Alphabet", country: "UNITED STATES", flag: "🇺🇸", what: "GOOGLE · YOUTUBE", worth: 3690,
    logoType: "logo", logo: "google.svg",
    caption: "Number three: *Alphabet*, the parent of Google. Billions use its *search engine and YouTube* daily.",
    audio: "assets/companies/voice/v03.wav",
  },
  {
    rank: 2, key: "nvidia", name: "Nvidia", country: "UNITED STATES", flag: "🇺🇸", what: "AI CHIPS (GPUs)", worth: 3780,
    logoType: "logo", logo: "nvidia_official.svg",
    caption: "Number two: *Nvidia*, from California. Its chips power the *AI boom*, and it once nearly passed Apple.",
    audio: "assets/companies/voice/v02.wav",
  },
  {
    rank: 1, key: "apple", name: "Apple", country: "UNITED STATES", flag: "🇺🇸", what: "IPHONE · MAC · SERVICES", worth: 5100,
    logoType: "logo", logo: "apple.svg",
    caption: "And number one: *Apple*, worth over *$5 trillion*. The iPhone made it the most valuable company on Earth.",
    audio: "assets/companies/voice/v01.wav",
  },
];

export const HOOK = {
  audio: "assets/companies/voice/v00.wav",
  caption: "The 10 biggest companies in the world are worth over *$27 trillion*. Only *two* of them aren't American.",
};

export const OUTRO = {
  audio: "assets/companies/voice/v11.wav",
  caption: "Which company will be *number one* in 10 years? Comment below, and follow for more.",
};

export const AUDIO_DELAY = 4; // quadros antes da voz entrar
export const TAIL = 12; // respiro depois do fim do arquivo de áudio
export const OUTRO_HOLD = 30;
const DUR_8S = 8 * FPS; // todas as falas de ranking usam janela de 8s
const DUR_6S = 6 * FPS; // fecho usa janela de 6s

export const hookFrames = AUDIO_DELAY + DUR_8S + TAIL;
export const personFrames = AUDIO_DELAY + DUR_8S + TAIL;
export const outroFrames = AUDIO_DELAY + DUR_6S + TAIL + OUTRO_HOLD;

export const TOTAL_FRAMES_COMPANIES =
  hookFrames + COMPANIES.length * personFrames + outroFrames;
