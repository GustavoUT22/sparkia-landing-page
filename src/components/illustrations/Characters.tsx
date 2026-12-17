export const skin = {
  light: "#f6d3b3",
  medium: "#e2a97c",
  tan: "#c68655",
  deep: "#8a5634",
} as const;

export const hairColor = {
  black: "#1b1530",
  dark: "#2e2142",
  brown: "#6b4430",
  auburn: "#8a3f24",
} as const;

export type HairStyle = "short" | "spiky" | "long" | "pigtails" | "curly" | "bun";

type PersonProps = {
  x: number;
  y: number;
  s?: number;
  skinTone: string;
  hair: string;
  hairStyle: HairStyle;
  shirt: string;
  glasses?: boolean;
  headphones?: boolean;
  beard?: boolean;
  tall?: boolean;
};

const ink = "#1e1b4b";

function BackHair({ style, color }: { style: HairStyle; color: string }) {
  if (style === "long") {
    return <path d="M-26 -4C-28 -31 28 -31 26 -4L28 30C18 35-18 35-28 30Z" fill={color} />;
  }
  if (style === "pigtails") {
    return (
      <>
        <circle cx={-27} cy={6} r={9} fill={color} />
        <circle cx={27} cy={6} r={9} fill={color} />
      </>
    );
  }
  if (style === "bun") return <circle cx={0} cy={-27} r={10} fill={color} />;
  return null;
}

function FrontHair({ style, color }: { style: HairStyle; color: string }) {
  if (style === "short") {
    return <path d="M-23 1C-25-20-12-29 2-28 17-27 26-17 23 3 20-8 12-14 0-14-10-14-18-9-23 1Z" fill={color} />;
  }
  if (style === "spiky") {
    return <path d="M-23 0-21-17-13-15-9-28 0-20 8-29 12-17 21-19 23 0C14-11-14-11-23 0Z" fill={color} />;
  }
  if (style === "curly") {
    return (
      <g fill={color}>
        <circle cx={-16} cy={-12} r={9} />
        <circle cx={-6} cy={-19} r={10} />
        <circle cx={7} cy={-19} r={10} />
        <circle cx={17} cy={-12} r={9} />
        <circle cx={21} cy={-3} r={6} />
        <circle cx={-21} cy={-3} r={6} />
      </g>
    );
  }
  return <path d="M-23 0C-22-25 22-27 23-3 12-14-6-16-23 0Z" fill={color} />;
}

export function Person({
  x,
  y,
  s = 1,
  skinTone,
  hair,
  hairStyle,
  shirt,
  glasses,
  headphones,
  beard,
  tall,
}: PersonProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <BackHair style={hairStyle} color={hair} />
      <rect x={-6} y={14} width={12} height={24} rx={4} fill={skinTone} />
      <path
        d={tall ? "M-34 150V84C-34 50-22 36 0 36 22 36 34 50 34 84V150Z" : "M-34 84C-34 50-22 36 0 36 22 36 34 50 34 84Z"}
        fill={shirt}
      />
      <path d="M-8 37 0 46 8 37" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth={3} strokeLinecap="round" />
      <circle r={22} fill={skinTone} />
      <circle cx={-22} cy={4} r={4.5} fill={skinTone} />
      <circle cx={22} cy={4} r={4.5} fill={skinTone} />
      <FrontHair style={hairStyle} color={hair} />
      {beard && <path d="M-17 6C-16 24-6 26 0 26 6 26 16 24 17 6 12 14 6 12 0 12-6 12-12 14-17 6Z" fill={hair} />}
      <circle cx={-8} cy={3} r={2.7} fill={ink} />
      <circle cx={8} cy={3} r={2.7} fill={ink} />
      <path d="M-6 11Q0 16.5 6 11" fill="none" stroke={beard ? "#fff" : ink} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={-13} cy={9} r={3.5} fill="#f08da0" opacity={0.35} />
      <circle cx={13} cy={9} r={3.5} fill="#f08da0" opacity={0.35} />
      {glasses && (
        <g fill="none" stroke={ink} strokeWidth={2}>
          <circle cx={-8} cy={3} r={6.5} />
          <circle cx={8} cy={3} r={6.5} />
          <path d="M-1.5 3H1.5" />
        </g>
      )}
      {headphones && (
        <g>
          <path d="M-25 2C-26-33 26-33 25 2" fill="none" stroke={ink} strokeWidth={4.5} strokeLinecap="round" />
          <rect x={-31} y={-5} width={9} height={16} rx={4} fill="#a3e635" stroke={ink} strokeWidth={2} />
          <rect x={22} y={-5} width={9} height={16} rx={4} fill="#a3e635" stroke={ink} strokeWidth={2} />
        </g>
      )}
    </g>
  );
}

export function Robot({ x, y, s = 1, wave }: { x: number; y: number; s?: number; wave?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {wave && (
        <g>
          <rect x={84} y={30} width={10} height={30} rx={5} fill="#6525d3" transform="rotate(35 89 58)" />
          <circle cx={106} cy={33} r={7} fill="#a3e635" />
        </g>
      )}
      <rect x={47} y={10} width={6} height={16} rx={3} fill="#7c3aed" />
      <rect x={10} y={24} width={80} height={64} rx={24} fill="#7c3aed" />
      <path d="M50 1C50.7 6.2 52.8 8.3 58 9 52.8 9.7 50.7 11.8 50 17 49.3 11.8 47.2 9.7 42 9 47.2 8.3 49.3 6.2 50 1Z" fill="#a3e635" />
      <circle cx={37} cy={50} r={7} fill="#fff" />
      <circle cx={63} cy={50} r={7} fill="#fff" />
      <path d="M40 68Q50 77 60 68" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

export function Sparkle({ x, y, r = 8, fill = "#a3e635" }: { x: number; y: number; r?: number; fill?: string }) {
  const k = r * 0.28;
  return (
    <path
      d={`M${x} ${y - r}C${x + k * 0.4} ${y - k} ${x + k} ${y - k * 0.4} ${x + r} ${y}C${x + k} ${y + k * 0.4} ${x + k * 0.4} ${y + k} ${x} ${y + r}C${x - k * 0.4} ${y + k} ${x - k} ${y + k * 0.4} ${x - r} ${y}C${x - k} ${y - k * 0.4} ${x - k * 0.4} ${y - k} ${x} ${y - r}Z`}
      fill={fill}
    />
  );
}

export function starPath(cx: number, cy: number, r: number) {
  const points: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    points.push(`${(cx + radius * Math.cos(angle)).toFixed(1)} ${(cy + radius * Math.sin(angle)).toFixed(1)}`);
  }
  return `M${points.join("L")}Z`;
}
