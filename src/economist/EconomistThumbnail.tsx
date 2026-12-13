import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { FONT } from "../nvidia/visuals/common";

const RED = "#E3120B";
const BG = "#0a0a0a";
const SERIF = "Georgia, 'Times New Roman', serif";

/** Logo oficial "The Economist" — marca registrada simples (texto), não a arte da capa. */
const EconomistLogo: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <div
    style={{
      display: "inline-block", background: RED, padding: `${10 * scale}px ${22 * scale}px`,
      borderRadius: 4 * scale, boxShadow: "0 14px 40px rgba(0,0,0,0.6)", textAlign: "center",
    }}
  >
    <div style={{ fontFamily: SERIF, fontSize: 22 * scale, fontWeight: 400, color: "white", lineHeight: 1.05 }}>The</div>
    <div style={{ fontFamily: SERIF, fontSize: 30 * scale, fontWeight: 700, color: "white", lineHeight: 1.1, marginTop: -2 * scale }}>Economist</div>
  </div>
);

/** A capa real da edição "The World Ahead 2027", mostrada como card (não full-bleed) para citação/identificação. */
const CoverCard: React.FC<{ w: number; rotate?: number }> = ({ w, rotate = 4 }) => (
  <div style={{ width: w, transform: `rotate(${rotate}deg)`, position: "relative" }}>
    <div
      style={{
        borderRadius: 18, overflow: "hidden",
        boxShadow: "0 40px 90px rgba(0,0,0,0.75), 0 0 0 6px rgba(255,255,255,0.92)",
      }}
    >
      <Img src={staticFile("assets/economist/cover-2027.jpg")} style={{ width: "100%", display: "block" }} />
    </div>
    <div
      style={{
        position: "absolute", bottom: -w * 0.05, right: -w * 0.06, padding: `${w * 0.018}px ${w * 0.032}px`,
        borderRadius: 999, background: "#1a8f3c", color: "white", fontFamily: FONT, fontWeight: 900,
        fontSize: w * 0.052, letterSpacing: 0.5, whiteSpace: "nowrap", transform: "rotate(-4deg)",
        boxShadow: "0 10px 26px rgba(0,0,0,0.6), 0 0 0 4px #0a0a0a",
      }}
    >
      ✅ REAL COVER
    </div>
  </div>
);

export const EconomistThumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();
  const wide = width > height;
  const pad = wide ? 56 : 64;

  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(75% 45% at 30% 30%, rgba(227,18,11,0.28) 0%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #1a1212 0%, #0a0a0a 55%, #050505 100%)",
        }}
      />
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={width - 240 + i * 44} y={-90} width={15} height={300} fill={RED} opacity={0.4 - i * 0.08} transform={`rotate(35 ${width - 240 + i * 44} 0)`} />
        ))}
      </svg>

      <div style={{ position: "absolute", top: wide ? 40 : 72, left: pad, transform: "rotate(-2deg)" }}>
        <EconomistLogo scale={wide ? 1.3 : 1.65} />
      </div>

      <div style={{ position: "absolute", top: wide ? 150 : 230, left: pad, right: wide ? width * 0.42 : pad, fontFamily: FONT }}>
        <div
          style={{
            fontWeight: 900, lineHeight: 1.0, letterSpacing: -3, color: "white",
            fontSize: wide ? 72 : 92, WebkitTextStroke: "10px #0a0a0a", paintOrder: "stroke fill",
            textShadow: "0 12px 40px rgba(0,0,0,0.9)",
          }}
        >
          <div>WHAT THE 2027</div>
          <div style={{ color: RED, WebkitTextStroke: "10px #0a0a0a" }}>COVER WARNS</div>
          <div>ABOUT <span style={{ fontSize: wide ? 60 : 78 }}>⚠️</span></div>
        </div>
        <div
          style={{
            display: "inline-flex", alignItems: "baseline", gap: 14, marginTop: wide ? 20 : 34,
            background: "rgba(10,10,10,0.85)", border: `3px solid ${RED}`, borderRadius: 999,
            padding: wide ? "8px 24px" : "12px 32px", boxShadow: "0 10px 36px rgba(0,0,0,0.8)", whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: wide ? 50 : 72, color: RED, letterSpacing: -2 }}>10</span>
          <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: wide ? 24 : 34, color: "white", letterSpacing: 1 }}>REAL PREDICTIONS INSIDE</span>
        </div>
      </div>

      {wide ? (
        <div style={{ position: "absolute", right: 90, top: "50%", transform: "translateY(-50%)" }}>
          <CoverCard w={420} />
        </div>
      ) : (
        <div style={{ position: "absolute", left: (width - 640) / 2, top: 870 }}>
          <CoverCard w={640} />
        </div>
      )}

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 10, background: RED }} />
    </AbsoluteFill>
  );
};
