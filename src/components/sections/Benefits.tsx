import { benefits } from "@/content/home";
import { photos } from "@/content/photos";

import { BenefitArt } from "../illustrations/BenefitArt";
import { Photo } from "../Photo";

export function Benefits() {
  return (
    <section className="benefits-section" id="beneficios">
      <div className="container">
        <div className="section-heading centered" data-reveal>
          <span className="section-kicker violet">Beneficios</span>
          <h2>Pensado para tu hijo y tu tranquilidad</h2>
          <p>Clases prácticas, acompañadas y fáciles de coordinar para toda la familia.</p>
        </div>
        <div className="benefits-photo-wrap" data-reveal>
          <Photo
            className="benefits-photo"
            photo={photos.benefits}
            sizes="(max-width: 760px) calc(100vw - 40px), 1160px"
          />
        </div>
        <ul className="benefits-grid">
          {benefits.map((benefit) => (
            <li className="benefit-card" key={benefit.title} data-reveal>
              <div className={`benefit-art-wrap ${benefit.art}`}>
                <BenefitArt name={benefit.art} />
              </div>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
