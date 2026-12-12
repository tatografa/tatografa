/**
 * Top 10 AI Trends for 2027 — lista e fatos fornecidos pelo usuário, com
 * estatísticas de apoio verificadas (ver roteiro-top10-ai-trends-2027.md).
 */
export const FPS = 30;

export type Trend = {
  n: number;
  key: string;
  name: string;
  what: string;
  why: string;
  /** selo numérico de apoio (fonte verificada; ver roteiro) */
  stat: string;
  statLabel: string;
  icons: string[]; // chaves resolvidas em TrendIcon
  caption: string;
  audio: string;
};

export const TRENDS: Trend[] = [
  {
    n: 1, key: "agentic", name: "Agentic Workflows & Digital Employees",
    what: "AI agents that run entire processes end to end", why: "companies now demand real ROI, not just pilots",
    stat: "$376B", statLabel: "2027 AGENT SOFTWARE SPEND (GARTNER)", icons: ["robot", "server"],
    caption: "Number one: autonomous AI agents that run entire workflows, from sales to code, without waiting for a *prompt*.",
    audio: "assets/aitrends/voice/v01.wav",
  },
  {
    n: 2, key: "worldmodels", name: "World Models & Physical AI",
    what: "models that understand physics, space, and cause and effect", why: "AI expands from screens into robots and factories",
    stat: "10X", statLabel: "PHYSICAL AI VS DIGITAL AI (NVIDIA)", icons: ["globe", "factory"],
    caption: "Number two: AI that understands real-world *physics*, powering robots, factories, and self-driving logistics, not just screens.",
    audio: "assets/aitrends/voice/v02.wav",
  },
  {
    n: 3, key: "identity", name: "AI Agent Identity & Autonomous Security",
    what: "cybersecurity that manages and audits machine identities", why: "agents now touch databases and real money",
    stat: "109:1", statLabel: "MACHINE VS HUMAN IDENTITIES (PALO ALTO)", icons: ["shield", "lock"],
    caption: "Number three: cybersecurity built for *machines*, not humans, auditing and protecting every autonomous agent's actions.",
    audio: "assets/aitrends/voice/v03.wav",
  },
  {
    n: 4, key: "sovereign", name: "SovereignTech & Local AI Infrastructure",
    what: "nations and firms building their own clouds and models", why: "geopolitics and data laws push digital independence",
    stat: "1/3", statLabel: "OF NATIONS LOCKED INTO REGIONAL AI BY 2027 (GARTNER)", icons: ["flag", "cloud"],
    caption: "Number four: countries building their own AI *clouds* and data centers, so they don't depend on foreign tech.",
    audio: "assets/aitrends/voice/v04.wav",
  },
  {
    n: 5, key: "lqm", name: "Large Quantitative Models & Speech Reasoning",
    what: "models built for math, finance, and real-time voice", why: "they replace generic chat in critical forecasting tasks",
    stat: "BEYOND", statLabel: "TEXT-ONLY MODELS (GARTNER: \"LQM\")", icons: ["waveform", "mic"],
    caption: "Number five: specialized models built for math, finance, and real-time *voice reasoning*, not generic chat.",
    audio: "assets/aitrends/voice/v05.wav",
  },
  {
    n: 6, key: "context", name: "AI Context Platforms (Semantic Data Layer)",
    what: "platforms that give AI agents organized company context", why: "models without clean context hallucinate and waste money",
    stat: "CONTEXT", statLabel: "= TRUST (GARTNER SEMANTIC LAYER)", icons: ["layers", "database"],
    caption: "Number six: platforms that organize company data so AI agents stop *hallucinating* and start getting it right.",
    audio: "assets/aitrends/voice/v06.wav",
  },
  {
    n: 7, key: "disposable", name: "Disposable Applications & AI-Native Software",
    what: "software built on demand for one problem, then dropped", why: "the cost of generating software is nearly zero",
    stat: "BUILD→USE", statLabel: "→ DELETE (A16Z: \"DISPOSABLE SOFTWARE\")", icons: ["app", "zap"],
    caption: "Number seven: apps built by AI for *one task*, then thrown away, challenging the old subscription model.",
    audio: "assets/aitrends/voice/v07.wav",
  },
  {
    n: 8, key: "nextbillion", name: "Next-Billion AI Consumers in Emerging Markets",
    what: "AI assistants embedded into super-apps people already use", why: "monetizing billions beats selling pricey standalone subscriptions",
    stat: "500M+", statLabel: "WHATSAPP USERS IN INDIA ALONE (META)", icons: ["user", "mappin"],
    caption: "Number eight: AI assistants built into apps billions already use, across *India, Latin America, and Southeast Asia*.",
    audio: "assets/aitrends/voice/v08.wav",
  },
  {
    n: 9, key: "silicon", name: "Custom Silicon, Optical Networking & Energy",
    what: "the \"picks and shovels\" of AI: chips, fiber, power", why: "the 2027 bottleneck is energy and minerals, not just models",
    stat: "68 GW", statLabel: "AI DATA CENTER POWER BY 2027 (RAND)", icons: ["chip", "fiber"],
    caption: "Number nine: the real bottleneck of twenty twenty-seven: custom *chips*, fiber networks, and enough electricity to run it all.",
    audio: "assets/aitrends/voice/v09.wav",
  },
  {
    n: 10, key: "biocomputing", name: "Bio-Computing & Wetware-as-a-Service",
    what: "hybrid computers mixing living neurons with silicon", why: "a long-term answer to AI's energy and heat limits",
    stat: "2035", statLabel: "GARTNER'S FULL-SCALE HORIZON FOR WETWARE", icons: ["dna", "brain"],
    caption: "Number ten: computers that mix living *neurons* with silicon chips, a long-term answer to AI's energy problem.",
    audio: "assets/aitrends/voice/v10.wav",
  },
];

export const HOOK = {
  caption: "In 2027, AI moves *beyond chatbots*. These are the ten trends where the money is really going.",
  audio: "assets/aitrends/voice/v00.wav",
};

export const OUTRO = {
  caption: "Which of these ten trends will matter most in *2027*? Comment below, and follow for more.",
  audio: "assets/aitrends/voice/v11.wav",
};

export const AUDIO_DELAY = 4;
export const TAIL = 12;
export const OUTRO_HOLD = 30;
const DUR_8S = 8 * FPS;
const DUR_6S = 6 * FPS;

export const hookFrames = AUDIO_DELAY + DUR_8S + TAIL;
export const trendFrames = AUDIO_DELAY + DUR_8S + TAIL;
export const outroFrames = AUDIO_DELAY + DUR_6S + TAIL + OUTRO_HOLD;

export const TOTAL_FRAMES_AITRENDS = hookFrames + TRENDS.length * trendFrames + outroFrames;
