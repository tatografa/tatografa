import { Composition } from "remotion";
import { Cubo3D } from "./Cubo3D";
import { NvidiaReels } from "./nvidia/NvidiaReels";
import { FPS, HEIGHT, SCENES, TAIL_FRAMES, TOTAL_FRAMES, WIDTH } from "./nvidia/data";
import { SCENES_P2, TAIL_P2, TOTAL_FRAMES_P2 } from "./nvidia/data-part2";
import { SCENES_P3, TAIL_P3, TOTAL_FRAMES_P3 } from "./nvidia/data-part3";
import { SCENES_P4, TAIL_P4, TOTAL_FRAMES_P4 } from "./nvidia/data-part4";
import { SCENES_P5, TAIL_P5, TOTAL_FRAMES_P5 } from "./nvidia/data-part5";
import { SCENES_BTC1, TAIL_BTC1, TOTAL_FRAMES_BTC1 } from "./bitcoin/data-part1";
import { SCENES_BTC2, TAIL_BTC2, TOTAL_FRAMES_BTC2 } from "./bitcoin/data-part2";
import { SCENES_BTC3, TAIL_BTC3, TOTAL_FRAMES_BTC3 } from "./bitcoin/data-part3";
import { SCENES_BTC4, TAIL_BTC4, TOTAL_FRAMES_BTC4 } from "./bitcoin/data-part4";
import { BITCOIN_ORANGE } from "./nvidia/theme";
import { Thumbnail, ThumbProps } from "./nvidia/Thumbnail";
import { RichestReels } from "./richest/RichestReels";
import { TOTAL_FRAMES_RICH } from "./richest/data";
import { CompaniesReels } from "./companies/CompaniesReels";
import { TOTAL_FRAMES_COMPANIES } from "./companies/data";
import { AITrendsReels } from "./aitrends/AITrendsReels";
import { TOTAL_FRAMES_AITRENDS } from "./aitrends/data";
import { EconomistReels } from "./economist/EconomistReels";
import { TOTAL_FRAMES_ECONOMIST } from "./economist/data";
import { EconomistThumbnail } from "./economist/EconomistThumbnail";
import { Xmas5Reels } from "./xmas5/Xmas5Reels";
import { TOTAL_FRAMES_XMAS5 } from "./xmas5/data";
import { Xmas5Thumbnail } from "./xmas5/Xmas5Thumbnail";

const GREEN = "#76B900";
const RED = "#ff3b3b";

/** Foto real (Wikimedia Commons, CC BY 4.0) + logo oficial, usados em todas as thumbs. */
const REAL = {
  photo: "assets/jensen-portrait.jpg",
  photoCredit: "Photo: Peter Dasilva · CC BY 4.0",
  logoSrc: "assets/nvidia-logo-white.svg",
};

/** Thumbnails da série: uma por episódio. */
const THUMBS: (ThumbProps & { id: string })[] = [
  {
    id: "ThumbPart1",
    part: 1,
    headline: ["HOW", "NVIDIA", "WAS BORN"],
    bigNumber: "$4T",
    numberLabel: "FROM A DINER",
    accent: GREEN,
    ...REAL,
  },
  {
    id: "ThumbPart2",
    part: 2,
    headline: ["THE DAY", "IT ALMOST", "DIED"],
    bigNumber: "30",
    numberLabel: "DAYS LEFT",
    accent: RED,
    ...REAL,
  },
  {
    id: "ThumbPart3",
    part: 3,
    headline: ["HOW NVIDIA", "MAKES", "MONEY"],
    bigNumber: "$130B",
    numberLabel: "A YEAR",
    accent: GREEN,
    ...REAL,
  },
  {
    id: "ThumbPart4",
    part: 4,
    headline: ["THE MAN", "WHO RUNS", "NVIDIA"],
    bigNumber: "60",
    numberLabel: "DIRECT REPORTS",
    accent: GREEN,
    ...REAL,
  },
  {
    id: "ThumbPart5",
    part: 5,
    headline: ["HE QUIT.", "THEN HE", "CAME BACK"],
    bigNumber: "11",
    numberLabel: "DAYS OUT",
    accent: GREEN,
    ...REAL,
  },
  // Bitcoin: logo oficial (domínio público) + silhueta anônima do Satoshi
  {
    id: "ThumbBtc1",
    part: 1,
    headline: ["HOW BITCOIN", "WAS BORN"],
    bigNumber: "9",
    numberLabel: "PAGES THAT CHANGED MONEY",
    accent: BITCOIN_ORANGE,
    logoSrc: "assets/bitcoin-logo.svg",
    figure: "satoshi",
  },
  {
    id: "ThumbBtc2",
    part: 2,
    headline: ["HOW BITCOIN", "WORKS"],
    bigNumber: "21M",
    numberLabel: "COINS. NOT ONE MORE.",
    accent: BITCOIN_ORANGE,
    logoSrc: "assets/bitcoin-logo.svg",
    figure: "satoshi",
  },
  {
    id: "ThumbBtc3",
    part: 3,
    headline: ["WHO IS", "SATOSHI?"],
    bigNumber: "1.1M",
    numberLabel: "BTC NEVER MOVED",
    accent: BITCOIN_ORANGE,
    logoSrc: "assets/bitcoin-logo.svg",
    figure: "satoshi",
  },
  // Parte 4 em vermelho: episódio da queda (e quebra a mesmice das capas)
  {
    id: "ThumbBtc4",
    part: 4,
    headline: ["BITCOIN", "CRASHES"],
    bigNumber: "−52%",
    numberLabel: "FROM THE PEAK",
    accent: RED,
    logoSrc: "assets/bitcoin-logo.svg",
    figure: "satoshi",
  },
  {
    id: "ThumbBtc5",
    part: 5,
    headline: ["FORTUNES", "MADE & LOST"],
    bigNumber: "8,000",
    numberLabel: "BTC IN A LANDFILL",
    accent: BITCOIN_ORANGE,
    logoSrc: "assets/bitcoin-logo.svg",
    figure: "satoshi",
  },
  {
    id: "ThumbBtc6",
    part: 6,
    headline: ["WHO OWNS", "THE MOST", "BITCOIN?"],
    bigNumber: "1.1M",
    numberLabel: "BTC · STILL #1",
    accent: BITCOIN_ORANGE,
    logoSrc: "assets/bitcoin-logo.svg",
    figure: "satoshi",
  },
  // S&P 500: fundo = quadro da cena gerada no Higgsfield (sem logos de empresas)
  {
    id: "ThumbSP500",
    part: 1,
    tag: "TOP 10",
    headline: ["THE BIGGEST", "COMPANIES IN", "THE S&P 500"],
    bigNumber: "~40%",
    numberLabel: "OF THE WHOLE INDEX",
    accent: BITCOIN_ORANGE,
    photo: "assets/sp500-towers.jpg",
    noLogo: true,
  },
  // Top 10: piores quedas do Bitcoin (vermelho, como a Parte 4)
  {
    id: "ThumbBtcCrashes",
    part: 1,
    tag: "TOP 10",
    headline: ["BITCOIN'S", "WORST", "CRASHES"],
    bigNumber: "−99.9%",
    numberLabel: "THE WORST ONE EVER",
    accent: RED,
    logoSrc: "assets/bitcoin-logo.svg",
    figure: "satoshi",
  },
  // Fed: alta de juros esperada em 9/dez/2026 (fundo = quadro da cena gerada)
  {
    id: "ThumbFedHike",
    part: 1,
    tag: "WEDNESDAY · DEC 9",
    headline: ["THE FED IS", "ABOUT TO", "RAISE RATES"],
    bigNumber: "~95%",
    numberLabel: "ODDS OF A HIKE",
    accent: BITCOIN_ORANGE,
    photo: "assets/fed-dial.jpg",
    photoTop: 420,
    noLogo: true,
  },
  // Top 10 mais ricos do mundo: foto de domínio público (U.S. Air Force)
  {
    id: "ThumbRichest",
    part: 1,
    tag: "TOP 10",
    headline: ["THE 10", "RICHEST", "PEOPLE ALIVE"],
    bigNumber: "$2.7T",
    numberLabel: "COMBINED · 3 ARE SIBLINGS",
    accent: BITCOIN_ORANGE,
    photo: "assets/rich/musk.jpg",
    photoCredit: "Photo: U.S. Air Force / Trevor Cokley · Public domain",
    photoTop: 470,
    noLogo: true,
  },
  // Top 10 maiores empresas do mundo: fundo = quadro da cena do Apple (logo oficial)
  {
    id: "ThumbCompanies",
    part: 1,
    tag: "TOP 10",
    headline: ["THE WORLD'S", "BIGGEST", "COMPANIES"],
    bigNumber: "$27.5T",
    numberLabel: "COMBINED · ONLY 2 AREN'T US",
    accent: BITCOIN_ORANGE,
    photo: "assets/companies/thumb-bg.jpg",
    photoTop: 420,
    noLogo: true,
  },
  // Top 10 AI Trends 2027: fundo = quadro da cena #1 (ícones próprios)
  {
    id: "ThumbAITrends",
    part: 1,
    tag: "TOP 10",
    headline: ["AI TRENDS", "FOR", "2027"],
    bigNumber: "$376B",
    numberLabel: "AI SPEND BEYOND CHATBOTS",
    accent: "#8257FF",
    photo: "assets/aitrends/thumb-bg.jpg",
    photoTop: 420,
    noLogo: true,
  },
  // Warren Buffett: foto real (Wikimedia Commons, Mark Hirschey, CC BY-SA 2.0)
  {
    id: "ThumbBuffett1",
    part: 1,
    tag: "1930 – 2026",
    headline: ["WHY BUFFETT", "GAVE IT", "ALL AWAY"],
    bigNumber: "99.5%",
    numberLabel: "OF HIS ESTATE → CHARITY",
    accent: BITCOIN_ORANGE,
    photo: "assets/buffett-portrait.jpg",
    photoCredit: "Photo: Mark Hirschey · CC BY-SA 2.0",
    photoTop: 520,
    noLogo: true,
  },
];

/**
 * Componente raiz: cada <Composition> é um vídeo.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Reels vertical: A história da NVIDIA — Parte 1 */}
      <Composition
        id="NvidiaReels"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ scenes: SCENES, brand: "THE STORY OF NVIDIA", tail: TAIL_FRAMES }}
      />

      {/* Reels vertical: A história da NVIDIA — Parte 2 */}
      <Composition
        id="NvidiaReelsPart2"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_P2}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ scenes: SCENES_P2, brand: "THE STORY OF NVIDIA · PART 2", tail: TAIL_P2 }}
      />

      {/* Reels vertical: A história da NVIDIA — Parte 3 (charts e ícones) */}
      <Composition
        id="NvidiaReelsPart3"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_P3}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ scenes: SCENES_P3, brand: "THE STORY OF NVIDIA · PART 3", tail: TAIL_P3 }}
      />

      {/* Reels vertical: A história da NVIDIA — Parte 4 (Jensen Huang) */}
      <Composition
        id="NvidiaReelsPart4"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_P4}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ scenes: SCENES_P4, brand: "THE STORY OF NVIDIA · PART 4", tail: TAIL_P4 }}
      />

      {/* Reels vertical: A história da NVIDIA — Parte 5 (a saída e a volta de Jensen) */}
      <Composition
        id="NvidiaReelsPart5"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_P5}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ scenes: SCENES_P5, brand: "THE STORY OF NVIDIA · PART 5", tail: TAIL_P5 }}
      />

      {/* Reels vertical: Bitcoin — Parte 1 (como nasceu) */}
      <Composition
        id="BitcoinReelsPart1"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_BTC1}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          scenes: SCENES_BTC1,
          brand: "THE STORY OF BITCOIN · PART 1",
          tail: TAIL_BTC1,
          accent: BITCOIN_ORANGE,
        }}
      />

      {/* Reels vertical: Bitcoin — Parte 2 (como funciona) */}
      <Composition
        id="BitcoinReelsPart2"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_BTC2}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          scenes: SCENES_BTC2,
          brand: "THE STORY OF BITCOIN · PART 2",
          tail: TAIL_BTC2,
          accent: BITCOIN_ORANGE,
        }}
      />

      {/* Reels vertical: Bitcoin — Parte 3 (quem é Satoshi) */}
      <Composition
        id="BitcoinReelsPart3"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_BTC3}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          scenes: SCENES_BTC3,
          brand: "THE STORY OF BITCOIN · PART 3",
          tail: TAIL_BTC3,
          accent: BITCOIN_ORANGE,
        }}
      />

      {/* Reels vertical: Bitcoin — Parte 4 (a queda de nov/2026) */}
      <Composition
        id="BitcoinReelsPart4"
        component={NvidiaReels}
        durationInFrames={TOTAL_FRAMES_BTC4}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          scenes: SCENES_BTC4,
          brand: "THE STORY OF BITCOIN · PART 4",
          tail: TAIL_BTC4,
          accent: BITCOIN_ORANGE,
        }}
      />

      {/* Top 10: pessoas mais ricas do mundo (fotos reais, Remotion) */}
      <Composition
        id="RichestTop10"
        component={RichestReels}
        durationInFrames={TOTAL_FRAMES_RICH}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* Top 10: maiores empresas do mundo por valor de mercado (logos oficiais, Remotion) */}
      <Composition
        id="CompaniesTop10"
        component={CompaniesReels}
        durationInFrames={TOTAL_FRAMES_COMPANIES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* Top 10: AI trends for 2027 (ícones próprios, Remotion) */}
      <Composition
        id="AITrends2027"
        component={AITrendsReels}
        durationInFrames={TOTAL_FRAMES_AITRENDS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* The Economist · World Ahead 2027 (ícones próprios, Remotion) */}
      <Composition
        id="EconomistWorldAhead2027"
        component={EconomistReels}
        durationInFrames={TOTAL_FRAMES_ECONOMIST}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* Thumbnail dedicada: The Economist · World Ahead 2027 (logo real + capa real da edição) */}
      <Composition id="ThumbEconomist" component={EconomistThumbnail} durationInFrames={1} fps={1} width={1080} height={1920} />
      <Composition id="ThumbEconomistWide" component={EconomistThumbnail} durationInFrames={1} fps={1} width={1280} height={720} />

      <Composition
        id="Xmas5Top5"
        component={Xmas5Reels}
        durationInFrames={TOTAL_FRAMES_XMAS5}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition id="ThumbXmas5" component={Xmas5Thumbnail} durationInFrames={1} fps={1} width={1080} height={1920} />
      <Composition id="ThumbXmas5Wide" component={Xmas5Thumbnail} durationInFrames={1} fps={1} width={1280} height={720} />

      {/* Thumbnails — vertical 1080x1920 (capa de Shorts/Reels) */}
      {THUMBS.map(({ id, ...props }) => (
        <Composition
          key={id}
          id={id}
          component={Thumbnail}
          durationInFrames={1}
          fps={1}
          width={1080}
          height={1920}
          defaultProps={props}
        />
      ))}

      {/* Thumbnails — 16:9 1280x720 (YouTube tradicional / compartilhamento) */}
      {THUMBS.map(({ id, ...props }) => (
        <Composition
          key={`${id}Wide`}
          id={`${id}Wide`}
          component={Thumbnail}
          durationInFrames={1}
          fps={1}
          width={1280}
          height={720}
          defaultProps={props}
        />
      ))}

      {/* Exemplo original: cubo 3D girando */}
      <Composition
        id="Cubo3D"
        component={Cubo3D}
        durationInFrames={FPS * 6}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          texto: "Tatografa 3D",
          corDoCubo: "#4f7cff",
        }}
      />
    </>
  );
};
