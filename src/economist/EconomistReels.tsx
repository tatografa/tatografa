import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT } from "../nvidia/visuals/common";
import { IconCoin, IconGlobe, IconRobot } from "../nvidia/visuals/Icons";
import { IconWaveform } from "../aitrends/Icons";
import { IconBriefcase, IconShip } from "./Icons";
import {
  AUDIO_DELAY,
  framesFor,
  HOOK,
  OUTRO,
  Point,
  POINTS,
} from "./data";

const RED = "#E3120B"; // vermelho característico da Economist (cor de marca, não a arte da capa)
const BG = "#0a0a0a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const ICONS: Record<string, React.FC<{ size?: number; color?: string; strokeWidth?: number }>> = {
  robot: IconRobot, briefcase: IconBriefcase, waveform: IconWaveform, coin: IconCoin,
  globe: IconGlobe, ship: IconShip,
};

const PaperBackground: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BG }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(80% 45% at 50% 38%, rgba(227,18,11,0.22) 0%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #171212 0%, #0a0a0a 60%, #050505 100%)",
      }}
    />
    <AbsoluteFill style={{ opacity: 0.05, backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, transparent 1px, transparent 2px)" }} />
  </AbsoluteFill>
);

const TopBar: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: 60, fontFamily: FONT }}>
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < step ? RED : "rgba(255,255,255,0.15)" }} />
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 24, fontWeight: 800, letterSpacing: 4, color: "rgba(255,255,255,0.75)" }}>
      <span><span style={{ color: RED }}>■</span> THE ECONOMIST · WORLD AHEAD</span>
      <span>2027</span>
    </div>
  </div>
);

const Caption: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 2, fps, config: { damping: 18 } });
  const parts = text.split("*");
  return (
    <div
      style={{
        position: "absolute", left: 50, right: 50, bottom: 110, padding: "26px 34px", borderRadius: 26,
        background: "rgba(10,10,10,0.84)", border: `1.5px solid ${RED}55`, fontFamily: FONT, fontSize: 40,
        fontWeight: 800, lineHeight: 1.25, color: "white", textAlign: "center", opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
      }}
    >
      {parts.map((p, i) => (i % 2 ? <span key={i} style={{ color: RED }}>{p}</span> : <span key={i}>{p}</span>))}
    </div>
  );
};

const IconCard: React.FC<{ p: Point; w: number; h: number }> = ({ p, w, h }) => (
  <div
    style={{
      width: w, height: h, borderRadius: 28, background: "#f4f1ea", display: "flex", alignItems: "center",
      justifyContent: "center", gap: w * 0.08, boxShadow: "0 30px 60px rgba(0,0,0,0.7)",
    }}
  >
    {p.icons.map((key, i) => {
      const Ic = ICONS[key];
      return (
        <div key={i} style={{ width: h * 0.55, height: h * 0.55, borderRadius: "50%", background: `${RED}1a`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Ic size={h * 0.32} color={RED} strokeWidth={1.8} />
        </div>
      );
    })}
  </div>
);

const PointScene: React.FC<{ p: Point; step: number }> = ({ p, step }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const inS = spring({ frame, fps, config: { damping: 14 } });
  const rankS = spring({ frame: frame - 4, fps, config: { damping: 10, stiffness: 160 } });
  const tagS = spring({ frame: frame - 14, fps, config: { damping: 16 } });
  const cardW = 760, cardH = 340;

  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={step} />
      <div
        style={{
          position: "absolute", left: (width - cardW) / 2, top: 230, opacity: inS,
          transform: `translateY(${interpolate(inS, [0, 1], [60, 0])}px) scale(${interpolate(inS, [0, 1], [0.94, 1])})`,
        }}
      >
        <IconCard p={p} w={cardW} h={cardH} />
      </div>
      <div
        style={{
          position: "absolute", left: 40, top: 165, fontFamily: FONT, fontSize: 140, fontWeight: 900,
          color: RED, letterSpacing: -5, textShadow: "0 10px 40px rgba(0,0,0,0.85), 0 0 50px rgba(227,18,11,0.5)",
          transform: `scale(${interpolate(rankS, [0, 1], [1.8, 1])}) rotate(-4deg)`, opacity: Math.min(1, rankS * 1.5), transformOrigin: "left top",
        }}
      >
        #{p.n}
      </div>
      <div
        style={{
          position: "absolute", right: 46, top: 605, padding: "10px 24px", borderRadius: 20, background: RED,
          fontFamily: FONT, fontSize: 36, fontWeight: 900, color: "white", maxWidth: 420, textAlign: "center",
          transform: `rotate(2deg) scale(${interpolate(inS, [0, 1], [0.6, 1])})`, boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        }}
      >
        {p.officialTheme}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 695, fontFamily: FONT, opacity: tagS, transform: `translateY(${interpolate(tagS, [0, 1], [20, 0])}px)` }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: "rgba(255,255,255,0.6)", letterSpacing: 2, marginBottom: 4 }}>ONE OF THE EDITION'S 10 REAL THEMES</div>
        <div style={{ fontSize: 68, fontWeight: 900, color: "white", lineHeight: 1.05, letterSpacing: -1 }}>{p.title}</div>
      </div>
      <Caption text={p.caption} />
      <Sequence from={AUDIO_DELAY}>
        <Audio src={staticFile(p.audio)} />
      </Sequence>
    </AbsoluteFill>
  );
};

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const badgeS = spring({ frame: frame - 8, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={0} />
      {/* selo vermelho estilo "The Economist" (texto, não a arte da capa) */}
      <div
        style={{
          position: "absolute", left: (width - 360) / 2, top: 280, width: 360, padding: "18px 0", textAlign: "center",
          background: RED, borderRadius: 10, boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          transform: `scale(${interpolate(badgeS, [0, 1], [0.7, 1])})`, opacity: badgeS,
        }}
      >
        <span style={{ fontFamily: FONT, fontSize: 56, fontWeight: 900, color: "white", letterSpacing: 1 }}>The Economist</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontFamily: FONT, opacity: interpolate(frame, [20, 32], [0, 1], clamp) }}>
        <div style={{ fontSize: 120, fontWeight: 900, color: "white", lineHeight: 1.1 }}>THE WORLD</div>
        <div style={{ fontSize: 120, fontWeight: 900, color: RED, lineHeight: 1.1 }}>AHEAD 2027</div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "rgba(255,255,255,0.65)", marginTop: 18, letterSpacing: 2 }}>EDITED BY TOM STANDAGE</div>
      </div>
      <Caption text={HOOK.caption} />
      <Sequence from={AUDIO_DELAY}>
        <Audio src={staticFile(HOOK.audio)} />
      </Sequence>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={4} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 100, fontWeight: 900, color: "white", lineHeight: 1 }}>WHICH ONE</div>
        <div style={{ fontSize: 90, fontWeight: 900, color: RED, lineHeight: 1.1 }}>HITS HARDEST?</div>
      </div>
      {POINTS.map((p, i) => {
        const s = spring({ frame: frame - (40 + i * 8), fps, config: { damping: 14 } });
        const Ic = ICONS[p.icons[0]];
        const x = 100 + i * 300;
        return (
          <div
            key={p.key}
            style={{
              position: "absolute", left: x, top: 720, width: 240, height: 220, borderRadius: 20, overflow: "hidden",
              border: `3px solid ${RED}`, opacity: s, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
              background: "#f4f1ea", display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Ic size={70} color={RED} strokeWidth={1.8} />
            <div style={{ position: "absolute", left: 10, top: 6, fontFamily: FONT, fontSize: 34, fontWeight: 900, color: RED }}>#{p.n}</div>
          </div>
        );
      })}
      <Caption text={OUTRO.caption} />
      <Sequence from={AUDIO_DELAY}>
        <Audio src={staticFile(OUTRO.audio)} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const EconomistReels: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const musicVol = interpolate(frame, [0, 15, 30, durationInFrames - 30, durationInFrames - 5], [0, 0.2, 0.11, 0.11, 0], clamp);
  const hookDur = framesFor(HOOK.sec);
  let cursor = hookDur;
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("assets/musica.mp3")} volume={musicVol} loop />
      <Sequence from={0} durationInFrames={hookDur}>
        <HookScene />
      </Sequence>
      {POINTS.map((p, i) => {
        const dur = framesFor(p.sec);
        const from = cursor;
        cursor += dur;
        return (
          <Sequence key={p.key} from={from} durationInFrames={dur}>
            <PointScene p={p} step={i + 1} />
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={framesFor(OUTRO.sec, true)}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
