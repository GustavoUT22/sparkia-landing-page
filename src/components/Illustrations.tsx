import type { CourseId } from "@/content/courses";
import { coursePhotos, photos } from "@/content/photos";

import { Photo } from "./Photo";
import { ProgramAvatar } from "./illustrations/Scenes";
import { PythonBattle, StarGameEditor } from "./illustrations/Mockups";

const heroBlocks = [
  { label: "al presionar ▶", tone: "start" },
  { label: "por siempre", tone: "loop" },
  { label: "mover 10 pasos", tone: "move" },
  { label: "si toca ★ sumar 1 punto", tone: "score" },
];

export function HeroIllustration() {
  return (
    <div className="hero-media">
      <Photo
        className="hero-photo"
        photo={photos.hero}
        sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 46vw, 560px"
        preload
      />
      <div className="hero-float" aria-hidden="true">
        <span className="hero-float-title">{"{ mi primer juego }"}</span>
        <ul>
          {heroBlocks.map((block) => (
            <li key={block.label} className={`code-block ${block.tone}`}>
              {block.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProgramArt({ type }: { type: CourseId }) {
  return (
    <div className={`program-art ${type}`} aria-hidden="true">
      <ProgramAvatar type={type} />
    </div>
  );
}

const visualSizes = "(max-width: 760px) calc(100vw - 72px), (max-width: 1200px) 44vw, 540px";

function UniTerminal() {
  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-head">
        <span />
        <span />
        <span />
      </div>
      <p>
        <i>01</i> function resolver(reto) {"{"}
      </p>
      <p>
        <i>02</i>&nbsp;&nbsp; const pasos = analizar(reto);
      </p>
      <p>
        <i>03</i>&nbsp;&nbsp; return practicar(pasos);
      </p>
      <p>
        <i>04</i> {"}"}
      </p>
      <div className="terminal-result">✓ Compilado correctamente</div>
    </div>
  );
}

export function CourseVisual({ id, preload = false }: { id: CourseId; preload?: boolean }) {
  return (
    <div className={`course-visual photo-visual ${id}-visual`} data-reveal>
      <Photo className="course-photo" photo={coursePhotos[id]} sizes={visualSizes} preload={preload} />
      {id === "kids" && <span className="visual-label">PROYECTO FINAL</span>}
      <div className="visual-overlay">
        {id === "kids" && (
          <div className="mockup-frame">
            <StarGameEditor />
          </div>
        )}
        {id === "teens" && (
          <div className="mockup-frame">
            <PythonBattle />
          </div>
        )}
        {id === "uni" && <UniTerminal />}
      </div>
    </div>
  );
}
