import Image from "next/image";
import Link from "next/link";

import { WhatsAppButton } from "@/components/Brand";
import { Icon } from "@/components/Icon";
import { PageShell } from "@/components/PageShell";

export const metadata = {
  title: "Página no encontrada",
  description: "La página que buscas no existe o cambió de dirección. Revisa nuestros cursos de programación para niños, adolescentes y universitarios.",
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="page-hero not-found">
        <div className="container not-found-inner">
          <Image
            className="not-found-mascot"
            src="/mascota/mascota-ups-claro.svg"
            alt=""
            width={150}
            height={150}
            unoptimized
            priority
          />
          <div className="eyebrow">
            <Icon name="code" size={16} /> Error 404
          </div>
          <h1>¡Ups! Esta página no existe</h1>
          <p className="page-lead">
            Puede que el enlace esté mal escrito o que la página se haya movido. Equivocarse es parte
            de aprender: vuelve al inicio o escríbenos y te ayudamos.
          </p>
          <div className="course-actions not-found-actions">
            <Link className="button button-primary" href="/">
              Volver al inicio <Icon name="arrow" size={18} />
            </Link>
            <Link className="button button-secondary" href="/guias">
              Ver las guías
            </Link>
            <WhatsAppButton message="Hola, llegué a una página que no existe en la web de Sparkia.">
              Escríbenos por WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
