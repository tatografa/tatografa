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
import { AUDIO_DELAY, framesFor, HOOK, OUTRO, PEOPLE, Person } from "./data";

const ORANGE = "#F7931A";
const BG = "#0b0a09";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Fundo: papel escuro com brilho laranja e grão (mesma linguagem das colagens da série). */
const PaperBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(80% 45% at 50% 38%, rgba(247,147,26,0.20) 0%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #141210 0%, #0b0a09 60%, #070605 100%)",
        }}
      />
      {/* grão */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.12, mixBlendMode: "overlay" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 6} />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Barra de topo com a marca e o progresso da contagem. */
const TopBar: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: 60, fontFamily: FONT }}>
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < step ? ORANGE : "rgba(255,255,255,0.15)" }} />
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 26, fontWeight: 800, letterSpacing: 5, color: "rgba(255,255,255,0.75)" }}>
      <span><span style={{ color: ORANGE }}>●</span> TOP 10 · RICHEST PEOPLE</span>
      <span>BLOOMBERG · DEC 2026</span>
    </div>
  </div>
);

/** Legenda inferior com *destaques* em laranja. */
const Caption: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 2, fps, config: { damping: 18 } });
  const parts = text.split("*");
  return (
    <div
      style={{
        position: "absolute", left: 50, right: 50, bottom: 120, padding: "26px 34px", borderRadius: 26,
        background: "rgba(10,9,8,0.82)", border: `1.5px solid ${ORANGE}55`, fontFamily: FONT, fontSize: 44,
        fontWeight: 800, lineHeight: 1.25, color: "white", textAlign: "center", opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
      }}
    >
      {parts.map((p, i) => (i % 2 ? <span key={i} style={{ color: ORANGE }}>{p}</span> : <span key={i}>{p}</span>))}
    </div>
  );
};

/** Foto em "papel rasgado" com Ken Burns lento. */
const TornPhoto: React.FC<{ src: string; w: number; h: number; dur: number; rotate?: number; focusY?: string }> = ({
  src, w, h, dur, rotate = -1.5, focusY = "25%",
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, dur], [1.04, 1.14], clamp);
  // borda irregular (polígono fixo) para lembrar recorte de papel
  const pts: string[] = [];
  const N = 18;
  const jag = (i: number) => ((i * 37) % 11) / 11;
  for (let i = 0; i <= N; i++) pts.push(`${(i / N) * 100}% ${jag(i) * 2.2}%`);
  for (let i = 0; i <= N; i++) pts.push(`${100 - jag(i + 3) * 2.2}% ${(i / N) * 100}%`);
  for (let i = N; i >= 0; i--) pts.push(`${(i / N) * 100}% ${100 - jag(i + 5) * 2.2}%`);
  for (let i = N; i >= 0; i--) pts.push(`${jag(i + 7) * 2.2}% ${(i / N) * 100}%`);
  return (
    <div style={{ width: w, height: h, transform: `rotate(${rotate}deg)`, filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.7))" }}>
      <div style={{ width: "100%", height: "100%", clipPath: `polygon(${pts.join(",")})`, background: "#e9e4da", padding: 14, boxSizing: "border-box" }}>
        <div style={{ width: "100%", height: "100%", overflow: "hidden", clipPath: `polygon(${pts.join(",")})` }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `50% ${focusY}`, transform: `scale(${zoom})` }} />
        </div>
      </div>
    </div>
  );
};

const PersonScene: React.FC<{ p: Person; dur: number; step: number }> = ({ p, dur, step }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const inS = spring({ frame, fps, config: { damping: 14 } });
  const rankS = spring({ frame: frame - 4, fps, config: { damping: 10, stiffness: 160 } });
  const worth = Math.round(interpolate(frame, [10, 10 + fps * 1.2], [0, p.worth], clamp));
  const tagS = spring({ frame: frame - 14, fps, config: { damping: 16 } });
  const isTop = p.rank === 1;
  const photoW = 820, photoH = 900;
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={step} />
      {/* foto */}
      <div style={{ position: "absolute", left: (width - photoW) / 2, top: 230, opacity: inS, transform: `translateY(${interpolate(inS, [0, 1], [60, 0])}px) scale(${interpolate(inS, [0, 1], [0.94, 1])})` }}>
        <TornPhoto src={p.photo} w={photoW} h={photoH} dur={dur} rotate={p.rank % 2 ? -1.6 : 1.4} />
        <div style={{ position: "absolute", left: 30, bottom: 24, fontFamily: FONT, fontSize: 17, fontWeight: 700, color: "rgba(255,255,255,0.85)", textShadow: "0 1px 6px rgba(0,0,0,0.95)" }}>{p.credit}</div>
      </div>
      {/* posição */}
      <div style={{ position: "absolute", left: 40, top: 170, fontFamily: FONT, fontSize: isTop ? 230 : 200, fontWeight: 900, color: ORANGE, letterSpacing: -6, textShadow: "0 10px 40px rgba(0,0,0,0.85), 0 0 50px rgba(247,147,26,0.45)", transform: `scale(${interpolate(rankS, [0, 1], [1.8, 1])}) rotate(-4deg)`, opacity: Math.min(1, rankS * 1.5), transformOrigin: "left top" }}>
        #{p.rank}
      </div>
      {/* patrimônio */}
      <div style={{ position: "absolute", right: 46, top: 1010, padding: "10px 26px", borderRadius: 20, background: ORANGE, fontFamily: FONT, fontSize: 76, fontWeight: 900, color: "#0b0a09", transform: `rotate(3deg) scale(${interpolate(inS, [0, 1], [0.6, 1])})`, boxShadow: "0 16px 40px rgba(0,0,0,0.6)" }}>
        ${worth}B
      </div>
      {/* nome + origem + fonte */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1180, fontFamily: FONT, opacity: tagS, transform: `translateY(${interpolate(tagS, [0, 1], [20, 0])}px)` }}>
        <div style={{ fontSize: 84, fontWeight: 900, color: "white", lineHeight: 1, letterSpacing: -1 }}>{p.name}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 20, flexWrap: "wrap" }}>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3, color: "#0b0a09", background: "#e9e4da", padding: "8px 18px", borderRadius: 999 }}>📍 {p.origin}</span>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3, color: ORANGE, border: `2px solid ${ORANGE}`, padding: "6px 18px", borderRadius: 999 }}>{p.source}</span>
        </div>
      </div>
      <Caption text={p.caption} />
      <Sequence from={AUDIO_DELAY}>
        <Audio src={staticFile(p.audio)} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Gancho: mosaico com as 10 fotos, total e destaque dos 3 irmãos. */
const HookScene: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = interpolate(frame, [8, 8 + fps * 1.5], [0, 2.7], clamp);
  const sibAt = Math.round(fps * 3.6);
  const sib = spring({ frame: frame - sibAt, fps, config: { damping: 14 } });
  const order = [...PEOPLE].sort((a, b) => a.rank - b.rank); // 1..10
  const cw = 190, ch = 240, gx = 15, gy = 18, left = (1080 - (cw * 5 + gx * 4)) / 2, top = 640;
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={0} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 34, letterSpacing: 8, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>THE 10 RICHEST PEOPLE ARE WORTH</div>
        <div style={{ fontSize: 210, fontWeight: 900, color: ORANGE, lineHeight: 1.05, textShadow: "0 0 60px rgba(247,147,26,0.45)" }}>${total.toFixed(1)}T</div>
      </div>
      {order.map((p, i) => {
        const s = spring({ frame: frame - (6 + i * 3), fps, config: { damping: 14 } });
        const walton = p.key === "jim" || p.key === "rob" || p.key === "alice";
        const dim = frame > sibAt && !walton ? 0.25 : 1;
        return (
          <div key={p.key} style={{ position: "absolute", left: left + (i % 5) * (cw + gx), top: top + Math.floor(i / 5) * (ch + gy), width: cw, height: ch, borderRadius: 18, overflow: "hidden", opacity: s * dim, transform: `scale(${interpolate(s, [0, 1], [0.7, 1]) * (walton && frame > sibAt ? 1 + sib * 0.05 : 1)})`, border: walton && frame > sibAt ? `5px solid ${ORANGE}` : "3px solid #e9e4da", boxShadow: "0 16px 40px rgba(0,0,0,0.6)" }}>
            <Img src={staticFile(p.photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }} />
            <div style={{ position: "absolute", left: 10, top: 6, fontFamily: FONT, fontSize: 34, fontWeight: 900, color: ORANGE, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>#{p.rank}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, display: "flex", justifyContent: "center", opacity: sib }}>
        <span style={{ fontFamily: FONT, fontSize: 46, fontWeight: 900, color: "#0b0a09", background: ORANGE, padding: "10px 28px", borderRadius: 999, transform: `scale(${interpolate(sib, [0, 1], [0.6, 1])})` }}>3 OF THEM ARE SIBLINGS</span>
      </div>
      <Caption text={HOOK.caption} />
      <Sequence from={AUDIO_DELAY}>
        <Audio src={staticFile(HOOK.audio)} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Encerramento: o pódio com as 10 fotos em escada + pergunta. */
const OutroScene: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const order = [...PEOPLE].sort((a, b) => b.rank - a.rank); // 10..1
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={10} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 120, fontWeight: 900, color: "white", lineHeight: 1 }}>WHO'S <span style={{ color: ORANGE }}>#1</span></div>
        <div style={{ fontSize: 80, fontWeight: 900, color: "white", lineHeight: 1.1 }}>IN 10 YEARS?</div>
      </div>
      {order.map((p, i) => {
        const s = spring({ frame: frame - i * 3, fps, config: { damping: 14 } });
        const size = 150 + i * 14;
        const x = 60 + (i % 5) * 196;
        const y = 640 + Math.floor(i / 5) * 400 - (i % 5) * 20;
        return (
          <div key={p.key} style={{ position: "absolute", left: x, top: y, width: size * 0.9, height: size, borderRadius: 16, overflow: "hidden", border: p.rank === 1 ? `5px solid ${ORANGE}` : "3px solid #e9e4da", opacity: s, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)` }}>
            <Img src={staticFile(p.photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }} />
            <div style={{ position: "absolute", left: 8, bottom: 4, fontFamily: FONT, fontSize: 34, fontWeight: 900, color: ORANGE, textShadow: "0 2px 10px rgba(0,0,0,0.95)" }}>#{p.rank}</div>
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

export const RichestReels: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const musicVol = interpolate(frame, [0, 15, 30, durationInFrames - 30, durationInFrames - 5], [0, 0.22, 0.12, 0.12, 0], clamp);
  const hookDur = framesFor(HOOK.speech);
  let cursor = hookDur;
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("assets/musica.mp3")} volume={musicVol} loop />
      <Sequence from={0} durationInFrames={hookDur}>
        <HookScene dur={hookDur} />
      </Sequence>
      {PEOPLE.map((p, i) => {
        const dur = framesFor(p.speech);
        const from = cursor;
        cursor += dur;
        return (
          <Sequence key={p.key} from={from} durationInFrames={dur}>
            <PersonScene p={p} dur={dur} step={i + 1} />
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={framesFor(OUTRO.speech, true)}>
        <OutroScene dur={framesFor(OUTRO.speech, true)} />
      </Sequence>
    </AbsoluteFill>
  );
};
