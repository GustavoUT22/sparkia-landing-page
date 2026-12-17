import type { CourseId } from "@/content/courses";

import { hairColor, Person, Robot, skin, Sparkle, starPath } from "./Characters";

const ink = "#1e1b4b";

export function HeroScene() {
  return (
    <svg
      className="art-svg hero-scene"
      viewBox="0 0 560 480"
      role="img"
      aria-label="Ilustración de una niña en su laptop creando un videojuego con bloques de código, acompañada por el robot de Sparkia"
    >
      <path
        d="M58 128C82 44 222 12 342 30 472 50 548 132 532 252 516 372 430 452 290 458 150 464 38 402 30 292 25 222 44 176 58 128Z"
        fill="#efe9ff"
      />
      <path d="M150 300C140 230 170 190 212 176" fill="none" stroke="#a78bfa" strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" />
      <g transform="rotate(2 370 160)">
        <rect x={204} y={52} width={330} height={232} rx={20} fill="rgba(49,36,109,0.14)" />
        <rect x={196} y={40} width={330} height={232} rx={20} fill="#fff" />
        <path d="M196 60a20 20 0 0 1 20-20h290a20 20 0 0 1 20 20v14H196z" fill="#f4f1ff" />
        <circle cx={216} cy={58} r={4.5} fill="#c9c3ff" />
        <circle cx={230} cy={58} r={4.5} fill="#a3e635" />
        <circle cx={244} cy={58} r={4.5} fill="#7c3aed" />
        <text className="mono" x={258} y={62} fontSize={11} fill="#6b6790">
          mi-primer-juego
        </text>
        <rect x={208} y={88} width={120} height={26} rx={11} fill="#a3e635" />
        <text x={217} y={105} fontSize={10.5} fontWeight={700} fill={ink}>
          al hacer clic en ▶
        </text>
        <rect x={208} y={118} width={14} height={104} fill="#7c3aed" />
        <rect x={208} y={118} width={110} height={24} rx={6} fill="#7c3aed" />
        <text x={217} y={134} fontSize={10.5} fontWeight={700} fill="#fff">
          por siempre
        </text>
        <rect x={222} y={146} width={104} height={24} rx={6} fill="#a78bfa" />
        <text x={231} y={162} fontSize={10.5} fontWeight={700} fill={ink}>
          mover 10 pasos
        </text>
        <rect x={222} y={174} width={104} height={24} rx={6} fill="#4d7c0f" />
        <text x={231} y={190} fontSize={10.5} fontWeight={700} fill="#fff">
          sumar 1 punto
        </text>
        <rect x={208} y={204} width={90} height={16} rx={6} fill="#7c3aed" />
        <rect x={340} y={86} width={174} height={174} rx={12} fill="#2b285a" />
        <path d={starPath(370, 120, 9)} fill="#a3e635" />
        <path d={starPath(470, 142, 11)} fill="#fff" />
        <path d={starPath(420, 182, 7)} fill="#c9c3ff" />
        <path d="M370 86V104M470 100V124M420 150V168" stroke="rgba(255,255,255,0.3)" strokeWidth={3} strokeLinecap="round" />
        <path d="M340 236h174v12a12 12 0 0 1-12 12H352a12 12 0 0 1-12-12z" fill="#a3e635" />
        <Robot x={402} y={196} s={0.42} />
        <text x={350} y={104} fontSize={10} fontWeight={800} fill="#fff">
          ★ 12
        </text>
      </g>
      <Person x={150} y={268} s={1.3} skinTone={skin.tan} hair={hairColor.dark} hairStyle="pigtails" shirt="#a3e635" />
      <path d="M180 340C204 322 214 300 222 282" fill="none" stroke="#a3e635" strokeWidth={14} strokeLinecap="round" />
      <circle cx={224} cy={276} r={9} fill={skin.tan} />
      <rect x={70} y={330} width={160} height={84} rx={12} fill="#7c3aed" />
      <Sparkle x={150} y={372} r={13} />
      <rect x={36} y={410} width={492} height={16} rx={8} fill="#c9c3ff" />
      <Robot x={404} y={326} s={0.86} wave />
      <rect x={46} y={164} width={70} height={34} rx={12} fill="#fff" />
      <text className="mono" x={81} y={187} fontSize={15} fontWeight={800} fill="#7c3aed" textAnchor="middle">
        &lt;/&gt;
      </text>
      <g transform="rotate(-4 460 300)">
        <rect x={418} y={282} width={112} height={36} rx={12} fill={ink} />
        <text x={474} y={305} fontSize={13} fontWeight={800} fill="#a3e635" textAnchor="middle">
          ¡Funciona!
        </text>
      </g>
      <Sparkle x={60} y={300} r={9} fill="#a78bfa" />
      <Sparkle x={540} y={70} r={11} />
    </svg>
  );
}

const avatarConfig: Record<
  CourseId,
  { skinTone: string; hair: string; hairStyle: "pigtails" | "spiky" | "bun"; shirt: string; headphones?: boolean; glasses?: boolean }
> = {
  kids: { skinTone: skin.medium, hair: hairColor.brown, hairStyle: "pigtails", shirt: "#7c3aed" },
  teens: { skinTone: skin.deep, hair: hairColor.black, hairStyle: "spiky", shirt: "#a3e635", headphones: true },
  uni: { skinTone: skin.light, hair: hairColor.auburn, hairStyle: "bun", shirt: "#a78bfa", glasses: true },
};

export function ProgramAvatar({ type }: { type: CourseId }) {
  const config = avatarConfig[type];
  return (
    <svg className="program-avatar" viewBox="0 0 94 110" aria-hidden="true">
      <Person x={47} y={50} s={0.95} {...config} />
    </svg>
  );
}

export function KidPeek() {
  return (
    <svg className="visual-peek left" viewBox="0 0 120 110" aria-hidden="true">
      <Person x={60} y={40} s={1.15} skinTone={skin.light} hair={hairColor.brown} hairStyle="curly" shirt="#7c3aed" />
    </svg>
  );
}

export function TeenPeek() {
  return (
    <svg className="visual-peek right" viewBox="0 0 120 110" aria-hidden="true">
      <Person
        x={60}
        y={40}
        s={1.15}
        skinTone={skin.deep}
        hair={hairColor.black}
        hairStyle="spiky"
        shirt="#a3e635"
        headphones
      />
    </svg>
  );
}

const callTiles = [
  { label: "Instructor", bg: "#3d367a" },
  { label: "", bg: "#f1ebff" },
  { label: "", bg: "#4a4290" },
  { label: "", bg: "#433b82" },
  { label: "", bg: "#4a4290" },
  { label: "", bg: "#3d367a" },
];

const tilePeople = [
  { skinTone: skin.medium, hair: hairColor.dark, hairStyle: "short" as const, shirt: "#a3e635", beard: true },
  null,
  { skinTone: skin.tan, hair: hairColor.black, hairStyle: "long" as const, shirt: "#c4b5fd" },
  { skinTone: skin.light, hair: hairColor.brown, hairStyle: "short" as const, shirt: "#a3e635" },
  { skinTone: skin.deep, hair: hairColor.black, hairStyle: "curly" as const, shirt: "#f1ebff" },
  { skinTone: skin.medium, hair: hairColor.dark, hairStyle: "spiky" as const, shirt: "#a78bfa", glasses: true },
];

export function MethodScene() {
  return (
    <svg
      className="art-svg"
      viewBox="0 0 760 330"
      role="img"
      aria-label="Ilustración de una clase en vivo por videollamada: el instructor, varios alumnos y una pantalla compartida con bloques de código"
    >
      <defs>
        {callTiles.map((_, index) => {
          const col = index % 3;
          const row = Math.floor(index / 3);
          return (
            <clipPath id={`method-tile-${index}`} key={index}>
              <rect x={194 + col * 126} y={44 + row * 108} width={120} height={102} rx={10} />
            </clipPath>
          );
        })}
      </defs>
      <path d="M90 190C70 90 200 20 380 26 560 32 700 90 690 190 680 290 560 320 380 318 200 316 104 280 90 190Z" fill="#f4f1ff" />
      <rect x={176} y={26} width={408} height={256} rx={18} fill={ink} />
      <rect x={188} y={38} width={384} height={232} rx={10} fill="#2b285a" />
      {callTiles.map((tile, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        const tx = 194 + col * 126;
        const ty = 44 + row * 108;
        const person = tilePeople[index];
        return (
          <g key={index}>
            <rect x={tx} y={ty} width={120} height={102} rx={10} fill={tile.bg} />
            {person ? (
              <g clipPath={`url(#method-tile-${index})`}>
                <Person x={tx + 60} y={ty + 46} s={0.95} {...person} />
              </g>
            ) : (
              <g>
                <rect x={tx + 12} y={ty + 14} width={70} height={16} rx={5} fill="#a3e635" />
                <rect x={tx + 12} y={ty + 34} width={10} height={44} fill="#7c3aed" />
                <rect x={tx + 12} y={ty + 34} width={80} height={14} rx={4} fill="#7c3aed" />
                <rect x={tx + 22} y={ty + 52} width={76} height={14} rx={4} fill="#a78bfa" />
                <rect x={tx + 12} y={ty + 70} width={60} height={10} rx={4} fill="#7c3aed" />
                <path d={starPath(tx + 104, ty + 18, 8)} fill="#a3e635" />
              </g>
            )}
            {tile.label && (
              <g>
                <rect x={tx + 6} y={ty + 80} width={tile.label.length * 6.4 + 12} height={16} rx={8} fill="rgba(30,27,75,0.75)" />
                <text x={tx + 12} y={ty + 91.5} fontSize={9.5} fontWeight={700} fill="#fff">
                  {tile.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
      <path d="M140 282H620L604 300H156Z" fill="#c9c3ff" />
      <rect x={346} y={282} width={68} height={7} rx={3.5} fill="#a78bfa" />
      <Robot x={612} y={150} s={0.9} wave />
      <g transform="rotate(-4 110 110)">
        <rect x={40} y={88} width={142} height={38} rx={14} fill="#fff" stroke="#e7e5f1" strokeWidth={2} />
        <circle cx={60} cy={107} r={6} fill="#a3e635" />
        <text x={74} y={112} fontSize={13} fontWeight={800} fill={ink}>
          En vivo
        </text>
      </g>
      <g transform="rotate(3 100 200)">
        <rect x={30} y={180} width={150} height={38} rx={14} fill="#a3e635" />
        <text x={105} y={204} fontSize={13} fontWeight={800} fill={ink} textAnchor="middle">
          Máximo 8 alumnos
        </text>
      </g>
      <Sparkle x={720} y={60} r={10} />
      <Sparkle x={70} y={270} r={8} fill="#a78bfa" />
    </svg>
  );
}

export function FamilyScene() {
  return (
    <svg
      className="art-svg family-scene"
      viewBox="0 0 540 290"
      role="img"
      aria-label="Ilustración de una mamá y su hijo junto a la laptop durante una clase por videollamada, y un celular que recibe por WhatsApp el avance de la clase"
    >
      <defs>
        <clipPath id="family-people">
          <rect x={0} y={0} width={540} height={256} />
        </clipPath>
        <clipPath id="family-screen">
          <rect x={300} y={92} width={204} height={132} rx={8} />
        </clipPath>
      </defs>
      <rect x={288} y={80} width={228} height={156} rx={14} fill="#c9c3ff" />
      <rect x={300} y={92} width={204} height={132} rx={8} fill="#f1ebff" />
      <g clipPath="url(#family-screen)">
        <rect x={300} y={92} width={204} height={132} fill="#3d367a" />
        <Person x={384} y={150} s={1.05} skinTone={skin.medium} hair={hairColor.dark} hairStyle="short" shirt="#a3e635" beard />
        <rect x={442} y={168} width={54} height={48} rx={6} fill="#f1ebff" />
        <Person x={469} y={190} s={0.45} skinTone={skin.tan} hair={hairColor.black} hairStyle="short" shirt="#7c3aed" />
      </g>
      <path d="M262 236H542L530 252H274Z" fill="#a78bfa" />
      <g clipPath="url(#family-people)">
        <Person x={168} y={120} s={1.3} skinTone={skin.tan} hair={hairColor.black} hairStyle="long" shirt="#a78bfa" tall />
        <Person x={226} y={184} s={1.05} skinTone={skin.tan} hair={hairColor.black} hairStyle="short" shirt="#7c3aed" tall />
      </g>
      <rect x={60} y={252} width={482} height={14} rx={7} fill="rgba(255,255,255,0.22)" />
      <g transform="rotate(-6 70 120)">
        <rect x={22} y={22} width={104} height={178} rx={18} fill="#0f0d2a" />
        <rect x={30} y={36} width={88} height={150} rx={10} fill="#ece5dd" />
        <rect x={30} y={36} width={88} height={24} rx={10} fill="#075e54" />
        <rect x={30} y={50} width={88} height={10} fill="#075e54" />
        <text x={38} y={53} fontSize={9} fontWeight={700} fill="#fff">
          Sparkia
        </text>
        <rect x={36} y={70} width={78} height={64} rx={8} fill="#dcf8c6" />
        <text x={42} y={86} fontSize={8} fontWeight={700} fill="#075e54">
          Avance clase 2
        </text>
        <text x={42} y={100} fontSize={8} fill="#1f2937">
          Ya controla su
        </text>
        <text x={42} y={111} fontSize={8} fill="#1f2937">
          personaje con
        </text>
        <text x={42} y={122} fontSize={8} fill="#1f2937">
          el teclado ✓
        </text>
        <rect x={36} y={142} width={56} height={22} rx={8} fill="#fff" />
        <text x={42} y={157} fontSize={8} fill="#1f2937">
          ¡Gracias!
        </text>
      </g>
      <Sparkle x={520} y={50} r={10} />
      <Sparkle x={250} y={50} r={7} fill="#c9c3ff" />
    </svg>
  );
}
