import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";

const RED = "#C8102E";
const GOLD = "#F5C518";
const GREEN = "#1a6b3c";

const LOGOS = [
  { key: "amazon", src: "assets/xmas5/amazon.svg", crown: true },
  { key: "walmart", src: "assets/xmas5/walmart.svg" },
  { key: "apple", src: "assets/xmas5/apple.svg" },
  { key: "lidl", src: "assets/xmas5/lidl.svg" },
  { key: "costco", src: "assets/xmas5/costco.svg" },
];

const PaperBackground: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 20%, #3a0a12 0%, #0a0a0a 65%)`,
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)",
      }}
    />
  </AbsoluteFill>
);

const LogoChip: React.FC<{ src: string; w: number; crown?: boolean }> = ({ src, w, crown }) => (
  <div
    style={{
      position: "relative",
      width: w,
      height: w,
      background: "#f7f3ea",
      borderRadius: w * 0.18,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 10px 24px rgba(0,0,0,0.5)",
      border: crown ? `${w * 0.035}px solid ${GOLD}` : "none",
    }}
  >
    <div style={{ width: w * 0.72, height: w * 0.42, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
    {crown && (
      <div
        style={{
          position: "absolute",
          top: -w * 0.32,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: w * 0.34,
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
        }}
      >
        👑
      </div>
    )}
  </div>
);

export const Xmas5Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();
  const wide = width > height;

  const logoW = wide ? 128 : 190;

  return (
    <AbsoluteFill style={{ fontFamily: "'Arial Black', Helvetica, sans-serif" }}>
      <PaperBackground />

      {/* Top-5 badge */}
      <div
        style={{
          position: "absolute",
          top: wide ? 36 : 56,
          left: wide ? 48 : 48,
          background: RED,
          color: "white",
          padding: wide ? "8px 20px" : "10px 24px",
          borderRadius: 999,
          fontSize: wide ? 26 : 30,
          fontWeight: 900,
          letterSpacing: 1,
          boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
        }}
      >
        TOP 5 🎄
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: wide ? 90 : 150,
          left: 48,
          right: 48,
          textAlign: wide ? "left" : "center",
        }}
      >
        <div
          style={{
            color: "white",
            fontSize: wide ? 56 : 68,
            fontWeight: 900,
            lineHeight: 1.05,
            textShadow: "0 6px 18px rgba(0,0,0,0.6)",
          }}
        >
          WHO MAKES THE MOST
        </div>
        <div
          style={{
            color: GOLD,
            fontSize: wide ? 80 : 96,
            fontWeight: 900,
            lineHeight: 1.0,
            textShadow: "0 0 36px rgba(245,197,24,0.45), 0 6px 18px rgba(0,0,0,0.6)",
          }}
        >
          AT CHRISTMAS?
        </div>
      </div>

      {/* Logo row/grid */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: wide ? undefined : "47%",
          bottom: wide ? 110 : undefined,
          transform: wide ? undefined : "translateY(-50%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: wide ? 20 : 26,
        }}
      >
        {LOGOS.map((l) => (
          <LogoChip key={l.key} src={l.src} w={logoW} crown={l.crown} />
        ))}
      </div>

      {/* Stat pill */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: wide ? undefined : "63%",
          bottom: wide ? 28 : undefined,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: GREEN,
            color: "white",
            padding: wide ? "10px 28px" : "18px 40px",
            borderRadius: 999,
            fontSize: wide ? 30 : 42,
            fontWeight: 900,
            border: `3px solid ${GOLD}`,
            boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
          }}
        >
          #1 MAKES $2B+ EVERY DAY
        </div>
      </div>

      {!wide && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "74%",
            textAlign: "center",
            color: "rgba(255,255,255,0.85)",
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          GLOBAL Q4 REVENUE RANKED
        </div>
      )}

      {!wide && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 70,
            textAlign: "center",
            fontSize: 70,
          }}
        >
          🎅 🎁 🔔
        </div>
      )}
    </AbsoluteFill>
  );
};
