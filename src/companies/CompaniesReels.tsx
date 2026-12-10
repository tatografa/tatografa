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
import {
  AUDIO_DELAY,
  COMPANIES,
  Company,
  hookFrames,
  HOOK,
  outroFrames,
  OUTRO,
  personFrames,
} from "./data";

const ORANGE = "#F7931A";
const BG = "#0b0a09";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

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
      <AbsoluteFill style={{ opacity: 0.05, backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, transparent 1px, transparent 2px)" }} />
    </AbsoluteFill>
  );
};

const TopBar: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: 60, fontFamily: FONT }}>
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < step ? ORANGE : "rgba(255,255,255,0.15)" }} />
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 26, fontWeight: 800, letterSpacing: 5, color: "rgba(255,255,255,0.75)" }}>
      <span><span style={{ color: ORANGE }}>●</span> TOP 10 · BIGGEST COMPANIES</span>
      <span>DEC 2026</span>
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
        position: "absolute", left: 50, right: 50, bottom: 120, padding: "26px 34px", borderRadius: 26,
        background: "rgba(10,9,8,0.82)", border: `1.5px solid ${ORANGE}55`, fontFamily: FONT, fontSize: 42,
        fontWeight: 800, lineHeight: 1.25, color: "white", textAlign: "center", opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
      }}
    >
      {parts.map((p, i) => (i % 2 ? <span key={i} style={{ color: ORANGE }}>{p}</span> : <span key={i}>{p}</span>))}
    </div>
  );
};

/** Cartão com o logo (arquivo oficial) ou, sem arquivo, um wordmark de texto. */
const LogoCard: React.FC<{ c: Company; w: number; h: number }> = ({ c, w, h }) => (
  <div
    style={{
      width: w, height: h, borderRadius: 28, background: "#f4f1ea", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "0 6%", boxShadow: "0 30px 60px rgba(0,0,0,0.7)", overflow: "hidden",
    }}
  >
    {c.logoType === "logo" ? (
      <div style={{ width: w * 0.82, height: h * 0.5, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Img src={staticFile(`assets/companies/${c.logo}`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
    ) : (
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: w * 0.16, color: c.textColor ?? "#111", letterSpacing: 1 }}>{c.logo}</span>
    )}
  </div>
);

const CompanyScene: React.FC<{ c: Company; step: number }> = ({ c, step }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const inS = spring({ frame, fps, config: { damping: 14 } });
  const rankS = spring({ frame: frame - 4, fps, config: { damping: 10, stiffness: 160 } });
  const worth = interpolate(frame, [10, 10 + fps * 1.2], [0, c.worth], clamp);
  const tagS = spring({ frame: frame - 14, fps, config: { damping: 16 } });
  const isTop = c.rank === 1;
  const cardW = 820, cardH = 560;

  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={step} />
      <div
        style={{
          position: "absolute", left: (width - cardW) / 2, top: 260, opacity: inS,
          transform: `translateY(${interpolate(inS, [0, 1], [60, 0])}px) scale(${interpolate(inS, [0, 1], [0.94, 1])})`,
        }}
      >
        <LogoCard c={c} w={cardW} h={cardH} />
      </div>
      <div
        style={{
          position: "absolute", left: 40, top: 170, fontFamily: FONT, fontSize: isTop ? 230 : 200, fontWeight: 900,
          color: ORANGE, letterSpacing: -6, textShadow: "0 10px 40px rgba(0,0,0,0.85), 0 0 50px rgba(247,147,26,0.45)",
          transform: `scale(${interpolate(rankS, [0, 1], [1.8, 1])}) rotate(-4deg)`, opacity: Math.min(1, rankS * 1.5), transformOrigin: "left top",
        }}
      >
        #{c.rank}
      </div>
      <div
        style={{
          position: "absolute", right: 46, top: 860, padding: "10px 26px", borderRadius: 20, background: ORANGE,
          fontFamily: FONT, fontSize: c.worth >= 1000 ? 64 : 76, fontWeight: 900, color: "#0b0a09",
          transform: `rotate(3deg) scale(${interpolate(inS, [0, 1], [0.6, 1])})`, boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        }}
      >
        ${(worth / 1000).toFixed(2)}T
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1030, fontFamily: FONT, opacity: tagS, transform: `translateY(${interpolate(tagS, [0, 1], [20, 0])}px)` }}>
        <div style={{ fontSize: 84, fontWeight: 900, color: "white", lineHeight: 1, letterSpacing: -1 }}>{c.name}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 20, flexWrap: "wrap" }}>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3, color: "#0b0a09", background: "#e9e4da", padding: "8px 18px", borderRadius: 999 }}>
            {c.flag} {c.country}
          </span>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3, color: ORANGE, border: `2px solid ${ORANGE}`, padding: "6px 18px", borderRadius: 999 }}>
            {c.what}
          </span>
        </div>
      </div>
      <Caption text={c.caption} />
      <Sequence from={AUDIO_DELAY}>
        <Audio src={staticFile(c.audio)} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Gancho: mosaico com os 10 logos e o total somado; destaca as 2 não-americanas. */
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = interpolate(frame, [8, 8 + fps * 1.5], [0, 27.5], clamp);
  const nonUsAt = Math.round(fps * 3.6);
  const nonUs = spring({ frame: frame - nonUsAt, fps, config: { damping: 14 } });
  const order = [...COMPANIES].sort((a, b) => a.rank - b.rank);
  const cw = 190, ch = 150, gx = 15, gy = 18, left = (1080 - (cw * 5 + gx * 4)) / 2, top = 650;
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={0} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 32, letterSpacing: 6, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>THE 10 BIGGEST COMPANIES ARE WORTH</div>
        <div style={{ fontSize: 190, fontWeight: 900, color: ORANGE, lineHeight: 1.05, textShadow: "0 0 60px rgba(247,147,26,0.45)" }}>${total.toFixed(1)}T</div>
      </div>
      {order.map((c, i) => {
        const s = spring({ frame: frame - (6 + i * 3), fps, config: { damping: 14 } });
        const nonAmerican = c.key === "tsmc" || c.key === "aramco";
        const dim = frame > nonUsAt && !nonAmerican ? 0.25 : 1;
        return (
          <div
            key={c.key}
            style={{
              position: "absolute", left: left + (i % 5) * (cw + gx), top: top + Math.floor(i / 5) * (ch + gy),
              width: cw, height: ch, borderRadius: 16, overflow: "hidden", opacity: s * dim,
              transform: `scale(${interpolate(s, [0, 1], [0.7, 1]) * (nonAmerican && frame > nonUsAt ? 1 + nonUs * 0.05 : 1)})`,
              border: nonAmerican && frame > nonUsAt ? `5px solid ${ORANGE}` : "3px solid #e9e4da", boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
              background: "#f4f1ea", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 8%",
            }}
          >
            {c.logoType === "logo" ? (
              <div style={{ width: cw * 0.88, height: ch * 0.62, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Img src={staticFile(`assets/companies/${c.logo}`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
            ) : (
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 26, color: c.textColor ?? "#111" }}>{c.logo}</span>
            )}
            <div style={{ position: "absolute", left: 8, top: 4, fontFamily: FONT, fontSize: 30, fontWeight: 900, color: ORANGE, textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>#{c.rank}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, display: "flex", justifyContent: "center", opacity: nonUs }}>
        <span style={{ fontFamily: FONT, fontSize: 40, fontWeight: 900, color: "#0b0a09", background: ORANGE, padding: "10px 28px", borderRadius: 999, textAlign: "center", transform: `scale(${interpolate(nonUs, [0, 1], [0.6, 1])})` }}>
          ONLY 2 AREN'T AMERICAN
        </span>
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
  const order = [...COMPANIES].sort((a, b) => b.rank - a.rank);
  return (
    <AbsoluteFill>
      <PaperBackground />
      <TopBar step={10} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 120, fontWeight: 900, color: "white", lineHeight: 1 }}>WHO'S <span style={{ color: ORANGE }}>#1</span></div>
        <div style={{ fontSize: 80, fontWeight: 900, color: "white", lineHeight: 1.1 }}>IN 10 YEARS?</div>
      </div>
      {order.map((c, i) => {
        const s = spring({ frame: frame - i * 3, fps, config: { damping: 14 } });
        const size = 150 + i * 14;
        const x = 60 + (i % 5) * 196;
        const y = 640 + Math.floor(i / 5) * 350 - (i % 5) * 20;
        return (
          <div
            key={c.key}
            style={{
              position: "absolute", left: x, top: y, width: size * 1.05, height: size * 0.8, borderRadius: 16, overflow: "hidden",
              border: c.rank === 1 ? `5px solid ${ORANGE}` : "3px solid #e9e4da", opacity: s,
              transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`, background: "#f4f1ea",
              display: "flex", alignItems: "center", justifyContent: "center", padding: "0 6%",
            }}
          >
            {c.logoType === "logo" ? (
              <div style={{ width: size * 1.05 * 0.84, height: size * 0.8 * 0.5, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Img src={staticFile(`assets/companies/${c.logo}`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
            ) : (
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 22, color: c.textColor ?? "#111" }}>{c.logo}</span>
            )}
            <div style={{ position: "absolute", left: 6, bottom: 2, fontFamily: FONT, fontSize: 30, fontWeight: 900, color: ORANGE }}>#{c.rank}</div>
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

export const CompaniesReels: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const musicVol = interpolate(frame, [0, 15, 30, durationInFrames - 30, durationInFrames - 5], [0, 0.22, 0.12, 0.12, 0], clamp);
  let cursor = hookFrames;
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("assets/musica.mp3")} volume={musicVol} loop />
      <Sequence from={0} durationInFrames={hookFrames}>
        <HookScene />
      </Sequence>
      {COMPANIES.map((c, i) => {
        const from = cursor;
        cursor += personFrames;
        return (
          <Sequence key={c.key} from={from} durationInFrames={personFrames}>
            <CompanyScene c={c} step={i + 1} />
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={outroFrames}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
