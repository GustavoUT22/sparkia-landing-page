import type { CourseId } from "@/content/courses";

import { KidPeek, HeroScene, ProgramAvatar, TeenPeek } from "./illustrations/Scenes";
import { PythonBattle, StarGameEditor } from "./illustrations/Mockups";

export function HeroIllustration() {
  return (
    <div className="hero-scene-wrap">
      <HeroScene />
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

function KidsVisual() {
  return (
    <div className="course-visual kids-visual" data-reveal>
      <span className="visual-label">PROYECTO FINAL</span>
      <div className="mockup-frame">
        <StarGameEditor />
      </div>
      <KidPeek />
    </div>
  );
}

function TeensVisual() {
  return (
    <div className="course-visual teens-visual" data-reveal>
      <div className="mockup-frame">
        <PythonBattle />
      </div>
      <TeenPeek />
    </div>
  );
}

function UniVisual() {
  return (
    <div className="course-visual uni-visual" data-reveal aria-hidden="true">
      <div className="terminal">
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
    </div>
  );
}

export function CourseVisual({ id }: { id: CourseId }) {
  if (id === "kids") return <KidsVisual />;
  if (id === "teens") return <TeensVisual />;
  return <UniVisual />;
}
