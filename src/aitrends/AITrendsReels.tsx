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
import {
  IconBrain,
  IconChip,
  IconCloud,
  IconFactory,
  IconGlobe,
  IconRobot,
  IconServer,
  IconUser,
} from "../nvidia/visuals/Icons";
import {
  IconAppWindow,
  IconDatabase,
  IconDna,
  IconFiber,
  IconFlag,
  IconLayers,
  IconLock,
  IconMapPin,
  IconMic,
  IconShield,
  IconWaveform,
  IconZap,
} from "./Icons";
import {
  AUDIO_DELAY,
  HOOK,
  hookFrames,
  OUTRO,
  outroFrames,
  Trend,
  trendFrames,
  TRENDS,
} from "./data";

const VIOLET = "#8257FF";
const BG = "#09080f";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const ICONS: Record<string, React.FC<{ size?: number; color?: string; strokeWidth?: number }>> = {
  robot: IconRobot, server: IconServer, globe: IconGlobe, factory: IconFactory,
  shield: IconShield, lock: IconLock, flag: IconFlag, cloud: IconCloud,
  waveform: IconWaveform, mic: IconMic, layers: IconLayers, database: IconDatabase,
  app: IconAppWindow, zap: IconZap, user: IconUser, mappin: IconMapPin,
  chip: IconChip, fiber: IconFiber, dna: IconDna, brain: IconBrain,
};

const PaperBackground: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BG }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(80% 45% at 50% 38%, rgba(130,87,255,0.22) 0%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #15101f 0%, #09080f 60%, #050408 100%)",
      }}
    />
    <AbsoluteFill style={{ opacity: 0.05, backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, transparent 1px, transparent 2px)" }} />
  </AbsoluteFill>
);

const TopBar: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: 60, fontFamily: FONT }}>
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < step ? VIOLET : "rgba(255,255,255,0.15)" }} />
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 26, fontWeight: 800, letterSpacing: 5, color: "rgba(255,255,255,0.75)" }}>
      <span><span style={{ color: VIOLET }}>●</span> TOP 10 · AI TRENDS</span>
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
        background: "rgba(9,8,15,0.84)", border: `1.5px solid ${VIOLET}55`, fontFamily: FONT, fontSize: 40,
        fontWeight: 800, lineHeight: 1.25, color: "white", textAlign: "center", opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
      }}
    >
      {parts.map((p, i) => (i % 2 ? <span key={i} style={{ color: VIOLET }}>{p}</span> : <span key={i}>{p}</span>))}
    </div>
  );
};

/** Cartão com os 2 ícones do trend, lado a lado, sobre fundo claro. */
const IconCard: React.FC<{ t: Trend; w: number; h: number }> = ({ t, w, h }) => (
  <div
    style={{
      width: w, height: h, borderRadius: 28, background: "#f4f1ea", display: "flex", alignItems: "center",
      justifyContent: "center", gap: w * 0.08, boxShadow: "0 30px 60px rgba(0,0,0,0.7)",
    }}
  >
    {t.icons.map((key, i) => {
      const Ic = ICONS[key];
      return (
        <div key={i} style={{ width: h * 0.55, height: h * 0.55, borderRadius: "50%", background: `${VIOLET}1a`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Ic size={h * 0.32} color={VIOLET} strokeWidth={1.8} />
        </div>
      );
    })}
  </div>
);

const TrendScene: React.FC<{ t: Trend; step: number }> = ({ t, step }) => {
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
        <IconCard t={t} w={cardW} h={cardH} />
      </div>
      <div
        style={{
          position: "absolute", left: 40, top: 165, fontFamily: FONT, fontSize: 140, fontWeight: 900,
          color: VIOLET, letterSpacing: -5, textShadow: "0 10px 40px rgba(0,0,0,0.85), 0 0 50px rgba(130,87,255,0.5)",
          transform: `scale(${interpolate(rankS, [0, 1], [1.8, 1])}) rotate(-4deg)`, opacity: Math.min(1, rankS * 1.5), transformOrigin: "left top",
        }}
      >
        #{t.n}
      </div>
      <div
        style={{
          position: "absolute", right: 46, top: 605, padding: "10px 24px", borderRadius: 20, background: VIOLET,
          fontFamily: FONT, fontSize: t.stat.length > 5 ? 44 : 60, fontWeight: 900, color: "#09080f",
          transform: `rotate(2deg) scale(${interpolate(inS, [0, 1], [0.6, 1])})`, boxShadow: "0 16px 40px rgba(0,0,0,0.6)", textAlign: "center",
        }}
      >
        {t.stat}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 695, fontFamily: FONT, opacity: tagS, transform: `translateY(${interpolate(tagS, [0, 1], [20, 0])}px)` }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: "rgba(255,255,255,0.6)", letterSpacing: 2, marginBottom: 4 }}>{t.statLabel}</div>
        <div style={{ fontSize: 62, fontWeight: 900, color: "white", lineHeight: 1.05, letterSpacing: -1 }}>{t.name}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <span style={{ fontSize: 26, fontWeight: 900, color: VIOLET, flexShrink: 0, marginTop: 2 }}>WHAT</span>
            <span style={{ fontSize: 28, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>{t.what}</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <span style={{ fontSize: 26, fontWeight: 900, color: VIOLET, flexShrink: 0, marginTop: 2 }}>WHY</span>
            <span style={{ fontSize: 28, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>{t.why}</span>
          </div>
        </div>
      </div>
      <Caption text={t.caption} />
      <Sequence from={AUDIO_DELAY}>
        <Audio src={staticFile(t.audio)} />
      </Sequence>
    </AbsoluteFill>
  );
};

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const order = TRENDS;
  const cw = 190, ch = 150, gx = 15, gy = 18, left = (1080 - (cw * 5 + gx * 4)) / 2, top = 650;
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={0} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 34, letterSpacing: 6, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>10 TRENDS BEYOND</div>
        <div style={{ fontSize: 130, fontWeight: 900, color: VIOLET, lineHeight: 1.05, textShadow: "0 0 60px rgba(130,87,255,0.5)" }}>CHATBOTS</div>
      </div>
      {order.map((t, i) => {
        const s = spring({ frame: frame - (6 + i * 3), fps, config: { damping: 14 } });
        const Ic1 = ICONS[t.icons[0]];
        return (
          <div
            key={t.key}
            style={{
              position: "absolute", left: left + (i % 5) * (cw + gx), top: top + Math.floor(i / 5) * (ch + gy),
              width: cw, height: ch, borderRadius: 16, overflow: "hidden", opacity: s,
              transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})`, border: "3px solid #e9e4da",
              boxShadow: "0 16px 40px rgba(0,0,0,0.6)", background: "#f4f1ea", display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Ic1 size={ch * 0.42} color={VIOLET} strokeWidth={1.8} />
            <div style={{ position: "absolute", left: 8, top: 4, fontFamily: FONT, fontSize: 30, fontWeight: 900, color: VIOLET }}>#{t.n}</div>
          </div>
        );
      })}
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
  const order = TRENDS;
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={10} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 110, fontWeight: 900, color: "white", lineHeight: 1 }}>WHICH TREND</div>
        <div style={{ fontSize: 90, fontWeight: 900, color: VIOLET, lineHeight: 1.1 }}>WINS 2027?</div>
      </div>
      {order.map((t, i) => {
        const s = spring({ frame: frame - i * 3, fps, config: { damping: 14 } });
        const size = 150 + i * 10;
        const x = 60 + (i % 5) * 196;
        const y = 640 + Math.floor(i / 5) * 350 - (i % 5) * 20;
        const Ic1 = ICONS[t.icons[0]];
        return (
          <div
            key={t.key}
            style={{
              position: "absolute", left: x, top: y, width: size * 1.05, height: size * 0.8, borderRadius: 16, overflow: "hidden",
              border: t.n === 1 ? `5px solid ${VIOLET}` : "3px solid #e9e4da", opacity: s,
              transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`, background: "#f4f1ea",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Ic1 size={size * 0.3} color={VIOLET} strokeWidth={1.8} />
            <div style={{ position: "absolute", left: 6, bottom: 2, fontFamily: FONT, fontSize: 28, fontWeight: 900, color: VIOLET }}>#{t.n}</div>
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

export const AITrendsReels: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const musicVol = interpolate(frame, [0, 15, 30, durationInFrames - 30, durationInFrames - 5], [0, 0.2, 0.11, 0.11, 0], clamp);
  let cursor = hookFrames;
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("assets/musica.mp3")} volume={musicVol} loop />
      <Sequence from={0} durationInFrames={hookFrames}>
        <HookScene />
      </Sequence>
      {TRENDS.map((t, i) => {
        const from = cursor;
        cursor += trendFrames;
        return (
          <Sequence key={t.key} from={from} durationInFrames={trendFrames}>
            <TrendScene t={t} step={i + 1} />
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={outroFrames}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
