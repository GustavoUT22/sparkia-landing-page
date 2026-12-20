import Link from "next/link";

import { COURSES_HUB_PATH } from "@/config/site";
import { landings } from "@/content/landings";
import { breadcrumbSchema, buildMetadata, courseListSchema } from "@/lib/seo";

import { DemoButton } from "../Brand";
import { Icon } from "../Icon";
import { JsonLdScript } from "../JsonLd";
import { Breadcrumbs, PageShell } from "../PageShell";
import { FinalCta } from "../sections/Closing";

const hubCrumbs = [
  { name: "Inicio", path: "/" },
  { name: "Cursos", path: COURSES_HUB_PATH },
];

export const coursesHubMetadata = buildMetadata({
  title: "Cursos de programación para niños",
  description:
    "Cursos de programación online en vivo para niños, adolescentes y universitarios en Perú: Scratch, Python, lógica y algoritmos, IA y clases particulares.",
  path: COURSES_HUB_PATH,
  ogTitle: "Cursos de programación para niños, adolescentes y universitarios",
});

export function CoursesHubPage() {
  return (
    <PageShell>
      <JsonLdScript data={[breadcrumbSchema(hubCrumbs), courseListSchema(landings)]} />
      <section className="page-hero compact">
        <div className="container">
          <div className="page-hero-copy narrow" data-reveal>
            <Breadcrumbs items={hubCrumbs} />
            <div className="eyebrow">
              <Icon name="spark" size={16} /> Cursos online en vivo
            </div>
            <h1>Cursos de programación para niños, adolescentes y universitarios</h1>
            <p className="page-lead">
              Clases online en vivo en grupos de máximo 8 alumnos. Elige el programa según la edad y
              el objetivo: crear videojuegos con Scratch, aprender Python con un mini-RPG, reforzar
              lógica y algoritmos, un taller con inteligencia artificial o clases particulares.
            </p>
            <div className="hero-actions">
              <DemoButton />
            </div>
          </div>
        </div>
      </section>
      <section className="page-section white" aria-labelledby="lista-cursos">
        <div className="container">
          <h2 id="lista-cursos" className="sr-only">
            Todos los cursos
          </h2>
          <ul className="related-grid guide-grid">
            {landings.map((landing) => (
              <li key={landing.slug} data-reveal>
                <Link className="related-card guide-card" href={landing.path}>
                  <span className={`section-kicker ${landing.tone}`}>{landing.eyebrow}</span>
                  <b>{landing.courseName}</b>
                  <span>{landing.seo.description}</span>
                  <span className="text-link">
                    Ver temario y precios <Icon name="arrow" size={17} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </PageShell>
  );
}
