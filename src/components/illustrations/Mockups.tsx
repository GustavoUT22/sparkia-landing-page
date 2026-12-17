import { Robot, starPath } from "./Characters";

const ink = "#1e1b4b";

function Block({
  x,
  y,
  w,
  h = 28,
  fill,
  text,
  color = ink,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill: string;
  text: string;
  color?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={fill} />
      <text x={x + 10} y={y + h / 2 + 4} fontSize={11.5} fontWeight={700} fill={color}>
        {text}
      </text>
    </g>
  );
}

const categories = [
  { label: "Movimiento", color: "#a78bfa" },
  { label: "Eventos", color: "#a3e635" },
  { label: "Control", color: "#7c3aed" },
  { label: "Variables", color: "#4d7c0f" },
  { label: "Sonido", color: "#c9c3ff" },
  { label: "Apariencia", color: "#6525d3" },
];

const fallingStars = [
  { x: 372, y: 112, r: 9, fill: "#a3e635" },
  { x: 432, y: 150, r: 11, fill: "#ffffff" },
  { x: 500, y: 104, r: 8, fill: "#a3e635" },
  { x: 542, y: 178, r: 10, fill: "#c9c3ff" },
  { x: 394, y: 204, r: 7, fill: "#ffffff" },
];

export function StarGameEditor() {
  return (
    <svg
      className="art-svg"
      viewBox="0 0 600 420"
      role="img"
      aria-label="Captura ilustrada del editor de bloques con el juego Lluvia de Estrellas: a la izquierda los bloques de código y a la derecha el robot atrapando estrellas que caen"
    >
      <rect x={16} y={24} width={572} height={380} rx={20} fill="rgba(30,27,75,0.12)" />
      <rect x={10} y={10} width={572} height={380} rx={20} fill="#fff" />
      <path d="M10 30a20 20 0 0 1 20-20h532a20 20 0 0 1 20 20v22H10z" fill="#f4f1ff" />
      <circle cx={32} cy={31} r={5} fill="#c9c3ff" />
      <circle cx={48} cy={31} r={5} fill="#a3e635" />
      <circle cx={64} cy={31} r={5} fill="#7c3aed" />
      <text x={82} y={36} fontSize={13.5} fontWeight={800} fill={ink}>
        Lluvia de Estrellas
      </text>
      <circle cx={522} cy={31} r={11} fill="#a3e635" />
      <path d="M518 25 527 31 518 37Z" fill={ink} />
      <rect x={541} y={23} width={16} height={16} rx={4} fill="#e7e5f1" />
      <rect x={545} y={27} width={8} height={8} rx={1.5} fill="#6b6790" />
      <path d="M10 52H106V390H30a20 20 0 0 1-20-20Z" fill="#faf9ff" />
      <path d="M106 52V390" stroke="#e7e5f1" strokeWidth={2} />
      {categories.map((category, index) => (
        <g key={category.label}>
          <circle cx={30} cy={80 + index * 36} r={8} fill={category.color} />
          <text x={44} y={84 + index * 36} fontSize={10.5} fontWeight={600} fill="#403b68">
            {category.label}
          </text>
        </g>
      ))}
      <rect x={122} y={66} width={176} height={32} rx={14} fill="#a3e635" />
      <text x={132} y={86} fontSize={11.5} fontWeight={700} fill={ink}>
        al hacer clic en ▶
      </text>
      <rect x={122} y={102} width={16} height={196} fill="#7c3aed" />
      <Block x={122} y={102} w={150} fill="#7c3aed" text="por siempre" color="#fff" />
      <Block x={138} y={134} w={166} fill="#a78bfa" text="cambiar y en -5" />
      <rect x={138} y={166} width={14} height={96} fill="#7c3aed" />
      <Block x={138} y={166} w={176} fill="#7c3aed" text="si toca al robot entonces" color="#fff" />
      <Block x={152} y={198} w={150} fill="#4d7c0f" text="sumar 1 a puntos" color="#fff" />
      <Block x={152} y={230} w={150} fill="#a78bfa" text="volver arriba al azar" />
      <rect x={138} y={262} width={100} height={14} rx={6} fill="#7c3aed" />
      <rect x={122} y={280} width={120} height={18} rx={7} fill="#7c3aed" />
      <rect x={122} y={318} width={176} height={32} rx={14} fill="#a3e635" />
      <text x={132} y={338} fontSize={11.5} fontWeight={700} fill={ink}>
        al presionar tecla →
      </text>
      <Block x={122} y={352} w={140} fill="#a78bfa" text="mover 10 pasos" />
      <rect x={338} y={64} width={232} height={210} rx={12} fill="#2b285a" />
      {fallingStars.map((star) => (
        <g key={`${star.x}-${star.y}`}>
          <path d={`M${star.x} ${star.y - 34}V${star.y - 16}`} stroke="rgba(255,255,255,0.3)" strokeWidth={3} strokeLinecap="round" />
          <path d={starPath(star.x, star.y, star.r)} fill={star.fill} />
        </g>
      ))}
      <text x={350} y={86} fontSize={11} fontWeight={800} fill="#fff">
        Puntos: 12
      </text>
      <text x={558} y={86} fontSize={12} fontWeight={800} fill="#a3e635" textAnchor="end">
        ♥ ♥ ♥
      </text>
      <path d="M338 252h232v10a12 12 0 0 1-12 12H350a12 12 0 0 1-12-12z" fill="#a3e635" />
      <Robot x={428} y={208} s={0.46} />
      <rect x={338} y={284} width={232} height={96} rx={12} fill="#faf9ff" stroke="#e7e5f1" strokeWidth={1.5} />
      <text x={350} y={302} fontSize={10} fontWeight={800} fill="#6b6790">
        OBJETOS
      </text>
      <rect x={350} y={310} width={62} height={60} rx={10} fill="#fff" stroke="#7c3aed" strokeWidth={2} />
      <Robot x={367} y={312} s={0.28} />
      <text x={381} y={364} fontSize={9} fontWeight={700} fill="#403b68" textAnchor="middle">
        Robot
      </text>
      <rect x={424} y={310} width={62} height={60} rx={10} fill="#fff" stroke="#e7e5f1" strokeWidth={1.5} />
      <path d={starPath(455, 332, 13)} fill="#a3e635" />
      <text x={455} y={364} fontSize={9} fontWeight={700} fill="#403b68" textAnchor="middle">
        Estrella
      </text>
      <rect x={498} y={310} width={62} height={60} rx={10} fill="#fff" stroke="#e7e5f1" strokeWidth={1.5} />
      <rect x={510} y={318} width={38} height={28} rx={5} fill="#2b285a" />
      <rect x={510} y={338} width={38} height={8} fill="#a3e635" />
      <text x={529} y={364} fontSize={9} fontWeight={700} fill="#403b68" textAnchor="middle">
        Fondo
      </text>
    </svg>
  );
}

const K = "#c4b5fd";
const S = "#bef264";
const N = "#d9f99d";
const F = "#ffffff";
const V = "#e0dcff";

const codeLines: [string, string][][] = [
  [
    ["import ", K],
    ["random", V],
  ],
  [],
  [
    ["vida_dragon = ", V],
    ["60", N],
  ],
  [
    ["while ", K],
    ["vida_dragon > ", V],
    ["0", N],
    [":", V],
  ],
  [
    ["    accion = ", V],
    ["input", F],
    ["(", V],
    ['"¿Atacar o huir? "', S],
    [")", V],
  ],
  [
    ["    if ", K],
    ["accion == ", V],
    ['"atacar"', S],
    [":", V],
  ],
  [
    ["        ataque = random.", V],
    ["randint", F],
    ["(", V],
    ["5", N],
    [", ", V],
    ["12", N],
    [")", V],
  ],
  [["        vida_dragon -= ataque", V]],
  [
    ["        print", F],
    ["(", V],
    ['"¡Golpe de"', S],
    [", ataque, ", V],
    ['"puntos!"', S],
    [")", V],
  ],
];

export function PythonBattle() {
  return (
    <svg
      className="art-svg code-art"
      viewBox="0 0 600 440"
      role="img"
      aria-label="Captura ilustrada de un programa en Python: la batalla contra el dragón de un mini-RPG, con su código, el resultado en la consola y la escena del combate"
    >
      <rect x={16} y={22} width={440} height={310} rx={16} fill="rgba(9,8,28,0.45)" />
      <rect x={10} y={10} width={440} height={310} rx={16} fill="#15132f" stroke="#39346d" strokeWidth={2} />
      <path d="M10 26a16 16 0 0 1 16-16h408a16 16 0 0 1 16 16v18H10z" fill="#2b285a" />
      <circle cx={30} cy={27} r={5} fill="#c9c3ff" />
      <circle cx={46} cy={27} r={5} fill="#a3e635" />
      <circle cx={62} cy={27} r={5} fill="#7c3aed" />
      <text className="mono" x={84} y={31} fontSize={12} fill="#c9c3ff">
        batalla_dragon.py
      </text>
      {codeLines.map((line, index) => (
        <g key={index}>
          <text className="mono" x={24} y={68 + index * 20} fontSize={11} fill="#6b6790">
            {index + 1}
          </text>
          <text className="mono" x={48} y={68 + index * 20} fontSize={12.5}>
            {line.map(([text, color], part) => (
              <tspan key={part} fill={color}>
                {text}
              </tspan>
            ))}
          </text>
        </g>
      ))}
      <path d="M24 254H436" stroke="#39346d" strokeWidth={1.5} />
      <text className="mono" x={24} y={278} fontSize={12.5}>
        <tspan fill="#fff">¿Atacar o huir? </tspan>
        <tspan fill="#a3e635">atacar</tspan>
      </text>
      <text className="mono" x={24} y={300} fontSize={12.5} fill="#fff">
        ¡Golpe de 9 puntos!
      </text>
      <rect x={176} y={289} width={8} height={14} fill="#a3e635" />
      <g transform="rotate(-3 440 330)">
        <rect x={306} y={240} width={280} height={190} rx={16} fill="rgba(9,8,28,0.4)" />
        <rect x={298} y={230} width={280} height={190} rx={16} fill="#f1ebff" stroke="#fff" strokeWidth={5} />
        <rect x={310} y={242} width={256} height={120} rx={8} fill="#c9c3ff" />
        <rect x={310} y={330} width={256} height={32} fill="#a3e635" />
        <rect x={310} y={330} width={256} height={6} fill="#4d7c0f" />
        <rect x={350} y={282} width={14} height={14} fill="#e2a97c" />
        <rect x={350} y={278} width={14} height={6} fill="#1b1530" />
        <rect x={347} y={296} width={20} height={20} fill="#7c3aed" />
        <rect x={350} y={316} width={5} height={14} fill={ink} />
        <rect x={359} y={316} width={5} height={14} fill={ink} />
        <rect x={367} y={300} width={6} height={6} fill="#e2a97c" />
        <rect x={371} y={282} width={4} height={22} fill="#fff" transform="rotate(20 373 300)" />
        <rect x={470} y={292} width={54} height={36} fill="#4d7c0f" />
        <rect x={512} y={272} width={30} height={24} fill="#4d7c0f" />
        <rect x={532} y={278} width={6} height={6} fill="#fff" />
        <rect x={540} y={288} width={8} height={4} fill="#fff" />
        <path d="M482 292 500 256 516 292Z" fill="#a3e635" />
        <rect x={452} y={312} width={20} height={8} fill="#4d7c0f" />
        <rect x={478} y={328} width={8} height={4} fill={ink} />
        <rect x={508} y={328} width={8} height={4} fill={ink} />
        <path d={starPath(466, 288, 12)} fill="#fff" />
        <text className="mono" x={430} y={270} fontSize={16} fontWeight={800} fill="#7c3aed">
          -9
        </text>
        <text className="mono" x={314} y={384} fontSize={10} fontWeight={800} fill={ink}>
          HÉROE
        </text>
        <rect x={314} y={390} width={112} height={10} rx={5} fill="#e0dcff" />
        <rect x={314} y={390} width={100} height={10} rx={5} fill="#4d7c0f" />
        <text className="mono" x={448} y={384} fontSize={10} fontWeight={800} fill={ink}>
          DRAGÓN 51/60
        </text>
        <rect x={448} y={390} width={112} height={10} rx={5} fill="#e0dcff" />
        <rect x={448} y={390} width={95} height={10} rx={5} fill="#7c3aed" />
      </g>
    </svg>
  );
}
