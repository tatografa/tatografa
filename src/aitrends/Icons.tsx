/**
 * Ícones novos para a série "Top 10 AI Trends 2027" (estilo igual ao de
 * src/nvidia/visuals/Icons.tsx: linha/stroke, viewBox 24x24, cor via `color`).
 */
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

export const IconShield: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" />
  </svg>
);

export const IconLock: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <rect x="4.5" y="11" width="15" height="9" rx="2" />
    <path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11" />
    <circle cx="12" cy="15.3" r="1.1" fill={p.color ?? "currentColor"} />
  </svg>
);

export const IconFlag: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M5 3v18" />
    <path d="M5 4h12.5c1.2 0 1.8 1.1 1 2L15.5 9.5 18.5 13c.8.9.2 2-1 2H5" />
  </svg>
);

export const IconLayers: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M12 3 3 8l9 5 9-5Z" />
    <path d="M3 13l9 5 9-5" />
    <path d="M3 18l9 5 9-5" />
  </svg>
);

export const IconDatabase: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
    <path d="M4.5 5.5V18c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.5" />
    <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
  </svg>
);

export const IconWaveform: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M3 12h2.5l2-6 3.5 15 3-11 2 7h5" />
  </svg>
);

export const IconMic: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <rect x="9" y="2.5" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
    <path d="M12 17.5V21M8.5 21h7" />
  </svg>
);

export const IconAppWindow: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <rect x="3" y="4.5" width="18" height="15" rx="2" />
    <path d="M3 8.5h18" />
    <circle cx="6" cy="6.5" r="0.6" fill={p.color ?? "currentColor"} />
  </svg>
);

export const IconZap: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M13 2 4 14h6l-1 8 9-12h-6Z" />
  </svg>
);

export const IconFiber: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M3 18 15 6" />
    <path d="M13 3l2 2M17 7l2 2M8 14l2 2" />
    <circle cx="19" cy="5" r="1.6" fill={p.color ?? "currentColor"} />
  </svg>
);

export const IconDna: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M7 3c0 7 10 11 10 18M17 3c0 7-10 11-10 18" />
    <path d="M7.8 8h8.4M6.8 12.5h10.4M7.8 17h8.4" />
  </svg>
);

export const IconMapPin: React.FC<IconProps> = (p) => (
  <svg {...base(p)}>
    <path d="M12 21s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12Z" />
    <circle cx="12" cy="9" r="2.3" />
  </svg>
);
