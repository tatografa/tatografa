import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT } from "../nvidia/visuals/common";
import { DynamicCaptions } from "./Captions";
import { AUDIO_DELAY, FPS, framesFor, HOOK, Item, ITEMS } from "./data";

const RED = "#C8102E";
const GOLD = "#F5C518";
const BG = "#0a0a0a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const PaperBackground: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BG }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(80% 45% at 50% 38%, rgba(200,16,46,0.24) 0%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #170c0e 0%, #0a0a0a 60%, #050505 100%)",
      }}
    />
    <AbsoluteFill style={{ opacity: 0.05, backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, transparent 1px, transparent 2px)" }} />
  </AbsoluteFill>
);

const TopBar: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: 60, fontFamily: FONT }}>
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < step ? RED : "rgba(255,255,255,0.15)" }} />
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 24, fontWeight: 800, letterSpacing: 4, color: "rgba(255,255,255,0.75)" }}>
      <span><span style={{ color: RED }}>●</span> TOP 5 · CHRISTMAS QUARTER</span>
      <span style={{ color: GOLD }}>Q4</span>
    </div>
  </div>
);

/** Zoom lento contínuo na cena inteira (quebra de padrão sem cortes bruscos). */
const SlowZoom: React.FC<{ durationInFrames: number; children: React.ReactNode }> = ({ durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1, 1.07], clamp);
  return <AbsoluteFill style={{ transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
};

const LogoCard: React.FC<{ logo: string; w: number; h: number }> = ({ logo, w, h }) => (
  <div
    style={{
      width: w, height: h, borderRadius: 28, background: "#f4f1ea", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "0 6%", boxShadow: "0 30px 60px rgba(0,0,0,0.7)", overflow: "hidden",
    }}
  >
    <div style={{ width: w * 0.8, height: h * 0.5, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile(logo)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
  </div>
);

const ItemScene: React.FC<{ it: Item; step: number; durationInFrames: number }> = ({ it, step, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const inS = spring({ frame, fps, config: { damping: 14 } });
  const rankS = spring({ frame: frame - 4, fps, config: { damping: 10, stiffness: 160 } });
  const tagS = spring({ frame: frame - 14, fps, config: { damping: 16 } });
  const cardW = 760, cardH = 340;
  const isTop = it.n === 1;

  const countFrom = 20, countDur = fps * 1.1;
  const counted = it.statValue != null ? interpolate(frame, [countFrom, countFrom + countDur], [0, it.statValue], clamp) : null;
  const statText = counted != null ? `$${counted.toFixed(it.decimals ?? 0)}B` : it.stat;

  // efeito de "virada" (destronamento) no #2: flash + tremor + carimbo, no instante exato da palavra "until"
  const untilWord = it.tension ? it.words.find((w) => w.text.toLowerCase().startsWith("until")) : undefined;
  const triggerFrame = untilWord ? AUDIO_DELAY + Math.round(untilWord.start * FPS) : null;
  const since = triggerFrame != null ? frame - triggerFrame : -999;
  const flash = triggerFrame != null ? interpolate(since, [0, 2, 16], [0, 0.6, 0], clamp) : 0;
  const shakeAmt = since >= 0 && since < 10 ? Math.sin(since * 3.2) * (9 * (1 - since / 10)) : 0;
  const stampS = triggerFrame != null ? spring({ frame: since - 2, fps, config: { damping: 9, stiffness: 220 } }) : 0;

  return (
    <AbsoluteFill style={{ transform: `translateX(${shakeAmt}px)` }}>
      <SlowZoom durationInFrames={durationInFrames}>
        <PaperBackground />
        <TopBar step={step} />
        <div
          style={{
            position: "absolute", left: (width - cardW) / 2, top: isTop ? 250 : 230, opacity: inS,
            transform: `translateY(${interpolate(inS, [0, 1], [60, 0])}px) scale(${interpolate(inS, [0, 1], [0.94, 1])})`,
          }}
        >
          <LogoCard logo={it.logo} w={cardW} h={cardH} />
        </div>
        <div
          style={{
            position: "absolute", left: 40, top: 165, fontFamily: FONT, fontSize: isTop ? 180 : 140, fontWeight: 900,
            color: isTop ? GOLD : RED, letterSpacing: -5, textShadow: `0 10px 40px rgba(0,0,0,0.85), 0 0 50px ${isTop ? "rgba(245,197,24,0.55)" : "rgba(200,16,46,0.5)"}`,
            transform: `scale(${interpolate(rankS, [0, 1], [1.8, 1])}) rotate(-4deg)`, opacity: Math.min(1, rankS * 1.5), transformOrigin: "left top",
          }}
        >
          {isTop ? "👑#1" : `#${it.n}`}
        </div>
        <div
          style={{
            position: "absolute", right: 46, top: 605, padding: "10px 24px", borderRadius: 20, background: RED,
            fontFamily: FONT, fontSize: 32, fontWeight: 900, color: "white", maxWidth: 440, textAlign: "center",
            transform: `rotate(2deg) scale(${interpolate(inS, [0, 1], [0.6, 1])})`, boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
          }}
        >
          {it.hookTag}
        </div>
        <div style={{ position: "absolute", left: 60, right: 60, top: 695, fontFamily: FONT, opacity: tagS, transform: `translateY(${interpolate(tagS, [0, 1], [20, 0])}px)` }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: "rgba(255,255,255,0.6)", letterSpacing: 2, marginBottom: 4 }}>{it.statLabel}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <span style={{ fontSize: 80, fontWeight: 900, color: GOLD, letterSpacing: -2, textShadow: "0 0 26px rgba(245,197,24,0.5)" }}>{statText}</span>
            <span style={{ fontSize: 50, fontWeight: 900, color: "white", lineHeight: 1.05 }}>{it.name}</span>
          </div>
        </div>

        {triggerFrame != null && (
          <>
            <AbsoluteFill style={{ background: RED, opacity: flash }} />
            {since >= -2 && (
              <div
                style={{
                  position: "absolute", left: width / 2 - 260, top: 840, width: 520, textAlign: "center",
                  padding: "16px 10px", border: `6px solid ${GOLD}`, borderRadius: 14, background: "rgba(10,10,10,0.82)",
                  transform: `rotate(-6deg) scale(${interpolate(stampS, [0, 1], [0.4, 1])})`, opacity: Math.min(1, Math.max(0, stampS * 1.4)),
                }}
              >
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: GOLD, letterSpacing: 2 }}>DETHRONED</span>
              </div>
            )}
          </>
        )}

        <DynamicCaptions words={it.words} />
        <Sequence from={AUDIO_DELAY}>
          <Audio src={staticFile(it.audio)} />
        </Sequence>
      </SlowZoom>
    </AbsoluteFill>
  );
};

const HookScene: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill>
      <SlowZoom durationInFrames={durationInFrames}>
        <PaperBackground />
        <TopBar step={0} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: FONT }}>
          <div style={{ fontSize: 56, fontWeight: 800, color: "rgba(255,255,255,0.7)", letterSpacing: 2, opacity: interpolate(frame, [4, 16], [0, 1], clamp) }}>
            ONE COMPANY MAKES
          </div>
          <div
            style={{
              fontSize: 148, fontWeight: 900, color: GOLD, lineHeight: 1.05, marginTop: 10,
              textShadow: "0 0 60px rgba(245,197,24,0.55)",
              transform: `scale(${interpolate(frame, [10, 22], [0.7, 1], clamp)})`, opacity: interpolate(frame, [10, 20], [0, 1], clamp),
            }}
          >
            $2B+ <span style={{ fontSize: 70, color: "white" }}>A DAY</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, color: RED, letterSpacing: 2, marginTop: 24, opacity: interpolate(frame, [30, 42], [0, 1], clamp) }}>
            AT CHRISTMAS 🎄
          </div>
        </div>
        <div style={{ position: "absolute", left: (width - 420) / 2, bottom: 300, width: 420, textAlign: "center", opacity: interpolate(frame, [60, 74], [0, 1], clamp) }}>
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, letterSpacing: 2, color: "white", background: "rgba(200,16,46,0.9)", padding: "12px 24px", borderRadius: 999 }}>
            TOP 5 · WHO WINS THE HOLIDAYS
          </span>
        </div>
        <DynamicCaptions words={HOOK.words} />
        <Sequence from={AUDIO_DELAY}>
          <Audio src={staticFile(HOOK.audio)} />
        </Sequence>
      </SlowZoom>
    </AbsoluteFill>
  );
};

export const Xmas5Reels: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const musicVol = interpolate(frame, [0, 15, 30, durationInFrames - 30, durationInFrames - 5], [0, 0.2, 0.11, 0.11, 0], clamp);
  const hookDur = framesFor(HOOK.sec);
  let cursor = hookDur;

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("assets/musica.mp3")} volume={musicVol} loop />
      <Sequence from={0} durationInFrames={hookDur}>
        <HookScene durationInFrames={hookDur} />
      </Sequence>
      {ITEMS.map((it, i) => {
        const dur = framesFor(it.sec, i === ITEMS.length - 1);
        const from = cursor;
        cursor += dur;
        return (
          <Sequence key={it.key} from={from} durationInFrames={dur}>
            <ItemScene it={it} step={i + 1} durationInFrames={dur} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
