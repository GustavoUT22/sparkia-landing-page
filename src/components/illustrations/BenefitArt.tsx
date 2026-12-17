import { hairColor, Person, Robot, skin, Sparkle, starPath } from "./Characters";

export type BenefitArtName =
  | "live"
  | "group"
  | "weekend"
  | "project"
  | "ai"
  | "whatsapp"
  | "demo"
  | "refund"
  | "installments";

const ink = "#1e1b4b";

const groupSkins = [skin.light, skin.tan, skin.deep, skin.medium, skin.medium, skin.light, skin.tan, skin.deep];

function Art({ name }: { name: BenefitArtName }) {
  switch (name) {
    case "live":
      return (
        <>
          <defs>
            <clipPath id="benefit-live-screen">
              <rect x={20} y={12} width={56} height={38} rx={4} />
            </clipPath>
          </defs>
          <rect x={14} y={6} width={68} height={50} rx={7} fill={ink} />
          <rect x={20} y={12} width={56} height={38} rx={4} fill="#3d367a" />
          <g clipPath="url(#benefit-live-screen)">
            <Person x={48} y={30} s={0.42} skinTone={skin.medium} hair={hairColor.dark} hairStyle="short" shirt="#a3e635" beard />
          </g>
          <path d="M6 56H90L86 64H10Z" fill="#c9c3ff" />
          <circle cx={70} cy={18} r={3.5} fill="#a3e635" />
        </>
      );
    case "group":
      return (
        <>
          {groupSkins.map((tone, index) => {
            const cx = 18 + (index % 4) * 20;
            const cy = 22 + Math.floor(index / 4) * 26;
            return (
              <g key={index}>
                <circle cx={cx} cy={cy + 12} r={9} fill={index % 2 === 0 ? "#a78bfa" : "#a3e635"} />
                <circle cx={cx} cy={cy} r={7} fill={tone} />
              </g>
            );
          })}
          <rect x={6} y={62} width={84} height={6} rx={3} fill="#e7e5f1" />
        </>
      );
    case "weekend":
      return (
        <>
          <rect x={14} y={6} width={68} height={60} rx={10} fill="#fff" stroke="#c9c3ff" strokeWidth={2} />
          <path d="M14 16a10 10 0 0 1 10-10h48a10 10 0 0 1 10 10v6H14z" fill="#7c3aed" />
          {["L", "M", "M", "J", "V", "S", "D"].map((day, index) => {
            const x = 20 + (index % 4) * 15;
            const y = 30 + Math.floor(index / 4) * 17;
            const weekend = index > 4;
            return (
              <g key={index}>
                <rect x={x} y={y} width={12} height={12} rx={3} fill={weekend ? "#a3e635" : "#f1ebff"} />
                <text x={x + 6} y={y + 9} fontSize={7} fontWeight={800} fill={weekend ? ink : "#6b6790"} textAnchor="middle">
                  {day}
                </text>
              </g>
            );
          })}
        </>
      );
    case "project":
      return (
        <>
          <rect x={10} y={8} width={76} height={54} rx={8} fill="#2b285a" />
          <path d={starPath(28, 24, 6)} fill="#a3e635" />
          <path d={starPath(66, 20, 5)} fill="#fff" />
          <path d={starPath(52, 34, 4)} fill="#c9c3ff" />
          <path d="M10 52h76v2a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="#a3e635" />
          <Robot x={36} y={30} s={0.22} />
        </>
      );
    case "ai":
      return (
        <>
          <Robot x={8} y={8} s={0.5} />
          <rect x={56} y={10} width={32} height={20} rx={8} fill="#a3e635" />
          <text x={72} y={24} fontSize={11} fontWeight={800} fill={ink} textAnchor="middle">
            IA
          </text>
          <path
            d="M66 62V44a4 4 0 0 1 8 0v8-12a4 4 0 0 1 8 0v12-8a4 4 0 0 1 8 0v14c0 6-4 10-10 10h-6c-5 0-8-4-8-6Z"
            fill={skin.medium}
            transform="translate(-6 -4)"
          />
          <path d="M54 40C50 36 50 30 54 26" fill="none" stroke="#7c3aed" strokeWidth={2.5} strokeLinecap="round" />
        </>
      );
    case "whatsapp":
      return (
        <>
          <rect x={30} y={2} width={38} height={68} rx={8} fill={ink} />
          <rect x={34} y={9} width={30} height={54} rx={4} fill="#ece5dd" />
          <rect x={37} y={14} width={22} height={12} rx={4} fill="#dcf8c6" />
          <rect x={39} y={30} width={22} height={10} rx={4} fill="#fff" />
          <rect x={37} y={44} width={24} height={14} rx={4} fill="#dcf8c6" />
          <circle cx={76} cy={16} r={11} fill="#25d366" />
          <path d="M71 16l3.5 3.5L81 13" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          <Sparkle x={18} y={50} r={7} fill="#a78bfa" />
        </>
      );
    case "demo":
      return (
        <>
          <g transform="rotate(-8 48 36)">
            <path d="M10 18h76v12a6 6 0 0 0 0 12v12H10V42a6 6 0 0 0 0-12z" fill="#a3e635" />
            <path d="M62 20V52" stroke={ink} strokeWidth={2} strokeDasharray="3 3" />
            <text x={36} y={40} fontSize={10} fontWeight={800} fill={ink} textAnchor="middle">
              GRATIS
            </text>
            <path d={starPath(74, 36, 6)} fill={ink} />
          </g>
        </>
      );
    case "refund":
      return (
        <>
          <path d="M48 4 78 14V34C78 52 64 63 48 68 32 63 18 52 18 34V14Z" fill="#7c3aed" />
          <path d="M48 12 70 19V34C70 47 60 55 48 59 36 55 26 47 26 34V19Z" fill="#a78bfa" />
          <text x={48} y={42} fontSize={13} fontWeight={800} fill="#fff" textAnchor="middle">
            100%
          </text>
          <Sparkle x={84} y={58} r={7} />
        </>
      );
    case "installments":
      return (
        <>
          <rect x={10} y={14} width={46} height={46} rx={12} fill="#f1ebff" stroke="#c9c3ff" strokeWidth={2} />
          <text x={33} y={44} fontSize={18} fontWeight={800} fill="#7c3aed" textAnchor="middle">
            1
          </text>
          <rect x={42} y={8} width={46} height={46} rx={12} fill="#a3e635" />
          <text x={65} y={38} fontSize={18} fontWeight={800} fill={ink} textAnchor="middle">
            2
          </text>
        </>
      );
  }
}

export function BenefitArt({ name }: { name: BenefitArtName }) {
  return (
    <svg className="benefit-art" viewBox="0 0 96 72" aria-hidden="true">
      <Art name={name} />
    </svg>
  );
}
