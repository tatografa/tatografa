/** Ícones novos para o vídeo "The Economist · World Ahead 2027" (mesmo estilo). */
type IconProps = { size?: number; color?: string; strokeWidth?: number };

const base = ({ size = 48, color = "currentColor", strokeWidth = 2 }: IconProps) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconBriefcase: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <rect x="2.5" y="7.5" width="19" height="12" rx="2" />
    <path d="M8 7.5V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8v1.7" />
    <path d="M2.5 13h19" />
  </svg>
);

export const IconShip: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M3 15l1.8 5h14.4l1.8-5" />
    <path d="M5.5 15V6h7l3.5 4" />
    <path d="M5.5 10h10" />
    <path d="M9 6V3h2v3" />
  </svg>
);
