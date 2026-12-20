# Auditoría de SEO y accesibilidad: sparkia-academy.vercel.app

Fecha: 19 de diciembre de 2026. Alcance: el sitio en producción `https://sparkia-academy.vercel.app` y su código en `web/`. Es solo una auditoría: no se cambió nada en el proyecto. Objetivo: WCAG 2.2 AA y las guías de Google Search Central. Se siguió la skill `seo-accessibility` en modo Auditar, y la skill `performance` para Core Web Vitals.

## Resumen ejecutivo

1. La base técnica está muy bien. Lighthouse da 100 en SEO y en buenas prácticas en todas las páginas, y entre 96 y 100 en accesibilidad. Las 14 URLs del sitemap responden 200 y cada una tiene un canonical que apunta a sí misma. La página 404 es real y lleva `noindex`. Cada página tiene su propio título, descripción e imagen Open Graph.
2. El riesgo más grande está fuera del código. El dominio antiguo `sparkia-landing-page.vercel.app` da 404, y siguen apuntando a él los folletos, los perfiles de redes, los mensajes de WhatsApp y las condiciones legales. Hay que redirigirlo y actualizar esas piezas.
3. GA4 y la verificación de Search Console todavía no están activos en producción: no se encontró en el HTML ni la etiqueta de GA ni la meta de verificación. El código ya está preparado y solo faltan las variables de entorno en Vercel.
4. axe encontró una sola violación: el texto `.price-note` tiene un contraste de 3,72:1, por debajo del 4,5:1 exigido, y aparece en 6 páginas. La revisión manual encontró además un problema de orden de foco en el menú móvil.
5. En móvil, el rendimiento medido en laboratorio es aceptable para LCP (1,0 a 2,1 s) y CLS (0). El tiempo de bloqueo (TBT) es alto, de 680 a 1.210 ms, en la portada, en Teens, en Clases particulares y en las guías, lo que pone en riesgo el INP. Hay que confirmarlo con datos de campo cuando haya tráfico.

## Método

- **Lighthouse 13.9** (paquete `lighthouse` de npm) con Edge sin interfaz, en modo móvil (simulación por defecto) y escritorio (`--preset=desktop`).
- **axe-core 4.14** inyectado con puppeteer-core en 12 URLs, en un viewport móvil de 390 px, con las etiquetas WCAG 2.0, 2.1 y 2.2 A/AA y las buenas prácticas.
- **Revisión manual automatizada con puppeteer**: 40 pulsaciones de Tab en la portada y en Kids para ver el orden de foco, si el foco se ve y si queda tapado por la cabecera fija. Además: el enlace para saltar al contenido, el menú móvil (Enter, Tab y Escape), `prefers-reduced-motion`, el ancho de 320 px, los encabezados, landmarks, textos alternativos, SVG y tamaño de las áreas táctiles.
- **SEO**: `curl` sobre `robots.txt`, `sitemap.xml`, cada URL del sitemap (código de estado, canonical y robots), las redirecciones http→https y de barra final, la 404 y el dominio antiguo. También se leyeron `layout.tsx`, `lib/seo.ts`, `config/site.ts`, `sitemap.ts`, `robots.ts` y `Analytics.tsx`.
- **No se hizo**: la prueba con un lector de pantalla real (NVDA o VoiceOver) ni el Rich Results Test de Google, que requiere navegador interactivo. Quedan como tareas pendientes (ver el final).

Los resultados en bruto están en el scratchpad de la sesión (`auditoria-sparkia/lh/*.json` y `audit-out.json`). Es temporal y puede borrarse.

## Puntuaciones de Lighthouse

Rendimiento / Accesibilidad / Buenas prácticas / SEO. Las métricas son de laboratorio con CPU ralentizada en móvil. Sirven de referencia, no son datos de campo.

| Página | Móvil P / A / BP / SEO | Móvil LCP · CLS · TBT | Escritorio P / A / BP / SEO | Escritorio LCP · TBT |
|---|---|---|---|---|
| Portada `/` | 73 / 96 / 100 / 100 | 2,1 s · 0 · 1.210 ms | 100 / 96 / 100 / 100 | 0,5 s · 0 ms |
| Kids `/cursos/kids-scratch-videojuegos` | 93 / 96 / 100 / 100 (*) | 1,3 s · 0 · 310 ms | 88 / 96 / 100 / 100 | 0,9 s · 210 ms |
| Teens `/cursos/teens-python-mini-rpg` | 80 / 96 / 100 / 100 | 1,6 s · 0 · 680 ms | 100 / 96 / 100 / 100 | 0,4 s · 0 ms |
| Clases particulares `/clases-particulares-programacion` | 77 / 96 / 100 / 100 | 1,6 s · 0 · 920 ms | 100 / 96 / 100 / 100 | 0,5 s · 0 ms |
| Índice de guías `/guias` | 94 / 100 / 100 / 100 | 1,0 s · 0 · 280 ms | 100 / 100 / 100 / 100 | 0,3 s · 30 ms |
| Guía `/guias/scratch-o-python-con-que-empezar` | 79 / 100 / 100 / 100 | 1,2 s · 0 · 890 ms | 99 / 100 / 100 / 100 | 0,4 s · 50 ms |

(*) La primera pasada de Kids en móvil dio 64, con LCP de 3,6 s. Se repitió sin otras tareas en paralelo y dio 93. La primera se descarta por interferencia. Que varíe tanto indica que la página está cerca del límite en dispositivos lentos.

El 96 de accesibilidad se debe siempre a lo mismo: el contraste de `.price-note` (hallazgo H3).

## Hallazgos ordenados por impacto

Escala de impacto: **bloqueante** > **grave** > **moderado** > **menor**.

| # | Criterio | Impacto | Ubicación | A quién afecta | Corrección |
|---|---|---|---|---|---|
| H1 | SEO: migración de dominio sin redirecciones (Search Central, "Mover un sitio con cambios de URL") | **Grave** | `sparkia-landing-page.vercel.app` da 404 (`DEPLOYMENT_NOT_FOUND`). Lo citan `folletos/*.html` y sus PDF y PNG en `folletos/out/`, `legal/condiciones.md`, `whatsapp/mensajes.md`, `redes/guia-paso-a-paso.md`, `redes/perfiles-por-red.md`, `marketing/README.md`, `marketing/guiones/posts-semanas-3-5.md`, `demo/guion-demo.md`, `documentos/datos/academia.js`, `ECOSISTEMA.md` y `web/README.md` | Familias que llegan desde un folleto, una bio o un mensaje de WhatsApp: ven un error y se pierde el contacto. No se encontraron QR que apunten a la web; los únicos QR son de Yape/Plin | Ver H1 abajo |
| H2 | SEO y medición: falta la verificación de Search Console y GA4 | **Grave** (para medir) | Producción: no hay `google-site-verification` ni `gtag` en el HTML. `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` y `NEXT_PUBLIC_GA_ID` están vacías en Vercel | Tú: no puedes medir visitas, clics a la demo ni búsquedas | Ver la sección de Search Console y GA4 |
| H3 | WCAG 1.4.3 Contraste mínimo (AA) | **Grave** | `.price-note` (`globals.css:762`), usado en `sections/Info.tsx:112` y `landing/CourseLandingPage.tsx:221`. Aparece en la portada y en las 5 landings | Personas con baja visión y cualquiera que mire el móvil al sol. Es la letra pequeña de los precios, justo donde se decide la compra | Color #817c90 sobre #f7f5fc da 3,72:1 a 11 px. Ver H3 abajo |
| H4 | WCAG 2.4.3 Orden del foco (A) y 2.1.1 Teclado | **Moderado** | `components/Header.tsx`: el `<button>` del menú está **después** del `<nav>` en el DOM. Al abrir el menú, el siguiente Tab va al botón "Reserva la demo gratis" del hero y se salta los 6 enlaces del menú. Además, al cerrar con Escape el foco no vuelve al botón | Usuarios de teclado, de lector de pantalla o de switch en pantallas estrechas o con zoom del 200 % o más, cuando se muestra el menú hamburguesa | Ver H4 abajo |
| H5 | Core Web Vitals: INP (skill `performance`) | **Moderado** | TBT móvil de 680 a 1.210 ms en la portada, Teens, Clases particulares y la guía. En la portada, "Style & Layout" ocupa 1,5 s del hilo principal. Hay 1.046 elementos DOM, muchos SVG en línea con `clipPath` (`illustrations/*`) y `backdrop-filter: blur(16px)` en la cabecera fija | Móviles de gama baja, que son comunes entre las familias objetivo. El primer toque, por ejemplo abrir una pregunta frecuente, puede tardar | Ver H5 abajo |
| H6 | SEO: E-E-A-T, autoría en contenido editorial (Search Central, "Contenido útil y fiable") | **Moderado** | `landing/ArticlePages.tsx` muestra solo "Publicado el…", sin autor. `lib/seo.ts` usa la organización como `author` en `articleSchema` | Padres que evalúan si fiarse de la guía, y los sistemas de Google o de IA que valoran quién escribe | Ver H6 abajo |
| H7 | SEO y navegación: `/cursos` da 404 y la miga "Cursos" lleva a `/#programas` | **Moderado** | `CourseLandingPage.tsx`, función `crumbs()`. Las URLs `/cursos/*` no tienen página padre | Quien recorta la URL o busca "cursos de programación para niños": no hay una página centro de cursos que posicione | Crear `app/cursos/page.tsx` con un listado de los cursos (y entonces incluir "Cursos" en `BreadcrumbList`), o al menos una redirección `/cursos` → `/#programas` |
| H8 | SEO técnico: canonical y hreflang heredados en la 404 | **Menor** | `app/layout.tsx` define `alternates: { canonical: "/", languages: { "es-PE": "/" } }`. La 404 hereda un canonical a la portada y la descripción larga del layout (235 caracteres) | Buscadores: señal contradictoria (404 con `noindex` y canonical a la home). No causa daño grave | Quitar `alternates` del layout, porque cada página ya lo define con `buildMetadata` |
| H9 | SEO técnico: `hreflang` innecesario y directiva `Host` no estándar | **Menor** | `lib/seo.ts` y `sitemap.ts` emiten `hreflang="es-PE"` autorreferente sin `x-default`. `robots.ts` emite `Host:`, que Google ignora | Nadie, en la práctica. Es ruido y la etiqueta suelta puede marcarse como error en herramientas de auditoría | En un sitio de un solo idioma, quitar `languages` de `alternates` y del sitemap, y quitar `host` de `robots.ts` |
| H10 | SEO on-page: títulos largos (más de 60 caracteres) | **Menor** | `content/landings.ts`: el título del Taller IA mide 78 caracteres con la plantilla, Universitarios 74, Teens 73, Kids y Clases particulares 68 | Google trunca el título en la página de resultados y se puede perder "Sparkia Academy" o la palabra clave final | Acortar `seo.title` a unos 42 caracteres, porque la plantilla añade " \| Sparkia Academy" (18 caracteres). Ejemplo: "Taller de videojuegos con IA para niños" |
| H11 | Datos estructurados: falta `WebSite` y el logo es SVG | **Menor** | `lib/seo.ts`, `organizationSchema`: `logo` apunta a `/icon.svg`. No hay `WebSite` en la portada | Google puede no elegir el logo para el panel de la marca. `WebSite` ayuda a que muestre el nombre del sitio | Añadir `logo` en PNG cuadrado de al menos 112×112 (por ejemplo `/logo-512.png`) y un nodo `WebSite` con `name`, `url` y `publisher` |
| H12 | WCAG 1.3.1 y buena práctica: mayúsculas escritas en el texto | **Menor** | `CourseLandingPage.tsx:85` y `:101` y `ArticlePages.tsx:41` usan `.toUpperCase()`. Por ejemplo, el H2 "QUÉ APRENDERÁ TU HIJO" | Algunos lectores de pantalla deletrean o enfatizan las mayúsculas. El encabezado en mayúsculas también es peor como texto para buscadores | Dejar el texto normal y usar `text-transform: uppercase` en `.mini-title` y `.section-kicker` |
| H13 | WCAG 2.4.11 Foco no tapado (AA) | **Menor** | Cabecera fija de 76 px. Al tabular hacia arriba por las preguntas frecuentes, un `summary` quedó en top=56, es decir, parcialmente tapado. `[id] { scroll-margin-top: 90px }` solo aplica a los anclajes | Usuarios de teclado. AA se cumple porque no queda tapado del todo, pero queda justo | `html { scroll-padding-top: 90px; }`, que también se aplica al desplazamiento por foco |
| H14 | Buena práctica: `/favicon.ico` da 404 | **Menor** | `app/` tiene `icon.svg` y `apple-icon.png`, pero no `favicon.ico` | Navegadores antiguos, lectores RSS y algunos rastreadores que piden la ruta fija | Añadir `app/favicon.ico` de 48×48, múltiplo de 48 como recomienda Google para el favicon en resultados |
| H15 | IA: la decisión sobre crawlers de IA no está documentada | **Menor** | `robots.ts` permite todo | Decisión de negocio: hoy GPTBot, ClaudeBot y Google-Extended pueden usar las guías | Escribir un ADR breve. Para una academia que quiere ser citada, permitir todo es razonable. No hace falta `llms.txt` |

### Detalle y código de los hallazgos principales

**H1. Dominio antiguo**

1. Redirección. En Vercel, en el proyecto de la web: Settings → Domains → Add → `sparkia-landing-page.vercel.app` → elegir "Redirect to" `sparkia-academy.vercel.app` con **308 Permanent**. Si Vercel dice que el subdominio no está disponible, porque se liberó al renombrar y otra cuenta lo tomó, la redirección ya no es posible y solo queda actualizar todas las piezas. Hay que comprobarlo en la consola, porque desde fuera no se ve.
2. Si la redirección funciona, comprobar que conserva la ruta:

```bash
curl -sI https://sparkia-landing-page.vercel.app/cursos/kids-scratch-videojuegos | grep -i location
# location: https://sparkia-academy.vercel.app/cursos/kids-scratch-videojuegos
```

3. Actualizar el dominio en estas piezas (no se tocó ninguna):
   - Material impreso o ya enviado: `folletos/kids-scratch.html:373` y `folletos/teens-python.html:385`. Después, regenerar `folletos/out/*.pdf|png` con `folletos/render.mjs`.
   - Texto legal: `legal/condiciones.md:152`.
   - Plantillas de mensajes: `whatsapp/mensajes.md`, líneas 4, 27 y 46. Revisa también las respuestas rápidas y el mensaje de ausencia ya configurados en WhatsApp Business.
   - Perfiles: `redes/guia-paso-a-paso.md` (74, 94, 99 y 143) y `redes/perfiles-por-red.md:5`. **Cambia el enlace en las bios reales** de Instagram, TikTok, Facebook y YouTube.
   - Otros: `marketing/README.md:36`, `marketing/guiones/posts-semanas-3-5.md:123` (si ya se publicó, edita el post), `demo/guion-demo.md:41`, `documentos/datos/academia.js:9`, `ECOSISTEMA.md:30` y `web/README.md:72`. Este último describe `NEXT_PUBLIC_SITE_URL` con el dominio viejo, aunque en producción ya está bien.
4. El código de la web no tiene el dominio escrito a mano: todo sale de `NEXT_PUBLIC_SITE_URL`, y en producción el canonical, el sitemap, el Open Graph y el JSON-LD apuntan correctamente a `sparkia-academy.vercel.app`.

**H3. Contraste de `.price-note`**

```css
.price-note {
  text-align: center;
  color: var(--ink-muted);
  font-size: 13px;
  margin-top: 24px;
}
```

`--ink-muted` (#6b6790) sobre #f7f5fc da 4,89:1 y cumple AA. Subir de 11 px a 13 px ayuda también a leerlo en móvil.

**H4. Menú móvil: orden de foco y Escape**

Lo más simple es poner el botón antes del `<nav>` en el DOM, mantener la posición visual con CSS y devolver el foco al botón al cerrar:

```tsx
const buttonRef = useRef<HTMLButtonElement>(null);

useEffect(() => {
  if (!menuOpen) return;
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    setMenuOpen(false);
    buttonRef.current?.focus();
  };
  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);
}, [menuOpen]);

return (
  <header className="header">
    <div className="container nav-wrap">
      <Logo />
      <button ref={buttonRef} type="button" className="menu-button" aria-controls="menu-principal" aria-expanded={menuOpen} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} onClick={() => setMenuOpen((open) => !open)}>
        <Icon name={menuOpen ? "x" : "menu"} />
      </button>
      <nav id="menu-principal" className={`nav ${menuOpen ? "open" : ""}`} aria-label="Navegación principal">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
      </nav>
      <WhatsAppButton className="nav-cta">Escríbenos por WhatsApp</WhatsAppButton>
    </div>
  </header>
);
```

```css
.menu-button { order: 3; }
```

Añadir un test de Playwright: abrir el menú con Enter, pulsar Tab y esperar que el foco esté en "Kids". Luego pulsar Escape y esperar que el foco vuelva al botón.

**H5. Bloqueo del hilo principal en móvil**

- Primero, medirlo en campo. Con GA4 activo, enviar las Web Vitals desde `useReportWebVitals` (`next/web-vitals`) como evento `web_vitals`. Cuando haya tráfico suficiente, revisar el informe de Core Web Vitals de Search Console y PageSpeed (CrUX).
- Candidatos a corregir, de mayor a menor efecto probable:
  1. Servir las ilustraciones SVG grandes (`illustrations/Scenes.tsx`, `Mockups.tsx` y `BenefitArt.tsx`) como archivo `<img src="/ilustraciones/x.svg" alt="…">` en lugar de en línea. Así salen del DOM y del cálculo de estilos, y el navegador las puede cachear.
  2. Desactivar `backdrop-filter` en la cabecera en móvil. Recalcular el desenfoque en cada scroll es caro en GPUs modestas:

```css
@media (max-width: 760px) {
  .header { backdrop-filter: none; background: rgba(251, 251, 254, 0.97); }
}
```

  3. Revisar el chunk `2b9q1-b9u507j.js` (73 KB, unos 500 ms de evaluación en móvil) con `next build --experimental-analyze` para ver qué componente cliente lo trae.
- Presupuesto propuesto: INP ≤ 200 ms en el percentil 75 de campo y TBT de laboratorio en móvil ≤ 300 ms.

**H6. Autoría visible en las guías**

```tsx
<p className="article-meta">
  Por <a href="/#metodo">{siteConfig.instructor.name}</a>, instructor de Sparkia Academy ·{" "}
  Publicado el <time dateTime={guia.datePublished}>{formatDate(guia.datePublished)}</time>
  {guia.dateModified !== guia.datePublished && (
    <> · Actualizado el <time dateTime={guia.dateModified}>{formatDate(guia.dateModified)}</time></>
  )}
  {" · "}{minutes} min de lectura
</p>
```

```ts
author: { "@type": "Person", name: siteConfig.instructor.name, url: absoluteUrl("/") },
publisher: providerSchema(),
```

**H8 y H9. Metadatos del layout, hreflang y robots**

```ts
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
};
```

```ts
alternates: { canonical: path },
```

```ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
```

En el bloque `metadata` del layout se conservan además `applicationName`, `openGraph`, `twitter` y `verification`; solo se quita `alternates`. Si se quita `alternates` del layout, la portada sigue teniendo su canonical por `buildMetadata` en `app/page.tsx`. En `sitemap.ts` hay que quitar también `alternates.languages`.

**H11. `WebSite` y logo en PNG**

```ts
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "es-PE",
    publisher: { "@id": organizationId },
  };
}
```

## Problemas agrupados por componente

| Componente o archivo | Hallazgos | Una sola corrección arregla |
|---|---|---|
| `app/globals.css`, `.price-note` | H3 | Las 6 páginas con precios |
| `app/globals.css`, `html` y `.header` | H5 (backdrop-filter), H13 (scroll-padding) | Todas las páginas |
| `components/Header.tsx` | H4 | Todas las páginas (la cabecera es común) |
| `components/illustrations/*` | H5 (DOM y estilo) | La portada y las landings |
| `app/layout.tsx` | H8 | La 404 y cualquier ruta futura sin metadatos propios |
| `lib/seo.ts` (`buildMetadata`, `organizationSchema`, `articleSchema`) | H6, H9, H11 | Todas las páginas, porque se genera desde una sola función |
| `app/sitemap.ts` y `app/robots.ts` | H9 | Todo el sitio |
| `content/landings.ts` (`seo.title`) | H10 | Las 5 landings |
| `landing/CourseLandingPage.tsx` y `ArticlePages.tsx` | H6, H7, H12 | Las 5 landings y las 5 guías |
| Fuera de `web/` (folletos, redes, WhatsApp, legal) | H1 | Los canales de captación |
| Vercel (variables de entorno y dominios) | H1, H2 | Medición y redirección |

## Lo que está bien (no tocar)

- `lang="es"`, un solo `h1` por página y encabezados sin saltos de nivel. Hay landmarks `header`, `main` y `footer`, y los `nav` tienen nombre ("Navegación principal", "Ruta de navegación", "Cursos", "Recursos").
- El enlace "Saltar al contenido" es lo primero al tabular, se ve al recibir el foco y lleva el foco a `main#contenido`.
- El foco se ve en todos los elementos: contorno violeta de 3 px con separación de 3 px.
- Las fotos tienen `alt` descriptivo, las mascotas decorativas `alt=""`, los SVG informativos `role="img"` con `aria-label` detallado y los decorativos `aria-hidden`.
- Los enlaces externos avisan de que abren WhatsApp o el formulario en otra pestaña: "(se abre WhatsApp en…)".
- Las preguntas frecuentes usan `<details>` y `<summary>`, que funcionan con teclado de forma nativa.
- Se respeta `prefers-reduced-motion`: no quedan animaciones infinitas y la aparición al hacer scroll se desactiva.
- A 320 px de ancho no hay scroll horizontal (WCAG 1.4.10). Las áreas táctiles pequeñas, como los enlaces del pie de 20 px de alto, cumplen 2.5.8 por la excepción de espaciado (10 px de separación).
- La versión canónica es única: http→https y la barra final redirigen con 308 directo, sin cadenas.
- La 404 devuelve un código 404 real (no un *soft 404*), con `noindex`, título propio y enlaces útiles.
- Hay una imagen OG dinámica por página. Twitter usa `summary_large_image`. En las guías, `og:type` es `article` con fechas.
- Datos estructurados: `EducationalOrganization` (con `sameAs`, `founder` y catálogo) en la portada, `Course` con `offers` en PEN, `FAQPage` y `BreadcrumbList` en las landings, y `Article` y `BreadcrumbList` en las guías. Todo se genera desde los datos y coincide con el contenido visible. Nota: Google ya casi no muestra resultados enriquecidos de `FAQPage` ni de Course Info. Conviene mantenerlos para otros buscadores y para la IA, pero sin esperar fragmentos enriquecidos.
- HSTS con `preload` y sin JavaScript de terceros, salvo GA cuando se active.

## Para Google Search Console y GA4

### Search Console

1. **Tipo de propiedad: "Prefijo de URL"** con `https://sparkia-academy.vercel.app/`. La propiedad de tipo "Dominio" exige un registro DNS, y en un subdominio de `vercel.app` no se controla el DNS. Cuando compres `sparkia.pe`, crea además una propiedad de dominio para ese dominio.
2. **Verificación (recomendada: etiqueta HTML)**:
   1. En Search Console elige "Etiqueta HTML" y copia **solo** el valor de `content="…"`.
   2. En Vercel, en Settings → Environment Variables, crea `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` con ese valor, solo en el entorno *Production*.
   3. Vuelve a desplegar. Las variables `NEXT_PUBLIC_*` se fijan al compilar, así que sin un despliegue nuevo no aparecen.
   4. Comprueba: `curl -s https://sparkia-academy.vercel.app/ | grep google-site-verification`. Después pulsa "Verificar".
   5. **No borres nunca la variable**: si la etiqueta desaparece, Search Console retira la verificación.
   - Alternativa: verificar con Google Analytics. Necesitas permiso de edición en la propiedad de GA4 y que el código de GA esté en la página. Como `Analytics.tsx` inyecta gtag después de la hidratación, esta vía puede fallar. Usa la etiqueta HTML como método principal y GA como respaldo.
3. **Enviar el sitemap**: en Sitemaps, escribe `sitemap.xml` y pulsa enviar. Debe detectar 14 URLs. Ya está referenciado en `robots.txt`.
4. **Inspeccionar URLs y solicitar indexación**, en este orden. Hay un cupo diario de unas 10 solicitudes, así que reparte en dos días si hace falta:
   1. `/`
   2. `/cursos/kids-scratch-videojuegos`
   3. `/cursos/teens-python-mini-rpg`
   4. `/clases-particulares-programacion`
   5. `/cursos/taller-ia-videojuegos-kids`
   6. `/cursos/universitarios-logica-algoritmos`
   7. `/guias`
   8. `/guias/scratch-o-python-con-que-empezar`
   9. `/guias/a-que-edad-puede-un-nino-empezar-a-programar`
   10. `/guias/vacaciones-utiles-online-curso-de-programacion` (tiene temporada: vacaciones útiles empiezan en enero)

   En cada una, "Probar URL publicada" y revisa en "Ver página probada" que el HTML renderizado tenga el contenido y el canonical declarado por el usuario coincida con la URL.
5. **Dominio antiguo**: busca en Google `site:sparkia-landing-page.vercel.app`. Si no aparece nada, no hace falta más. Si aparece y la redirección de H1 funciona, Google lo irá sustituyendo solo. La herramienta "Cambio de dirección" exige tener verificada la propiedad antigua, lo que no es posible si ya redirige, así que no merece la pena.
6. **Revisiones a las 1–3 semanas**: el informe de páginas (indexación), "Rastreada: actualmente sin indexar", Mejoras (rutas de exploración, FAQ), HTTPS y Core Web Vitals. Este último solo tendrá datos cuando haya tráfico suficiente en Chrome.
7. **Bing Webmaster Tools**: "Importar desde Google Search Console". Tarda un minuto y cubre Bing, Copilot y DuckDuckGo.

### GA4

1. Crea la propiedad "Sparkia Academy" con zona horaria (GMT-05:00) Lima y moneda PEN. Después crea un flujo web con la URL `https://sparkia-academy.vercel.app` y el nombre "Web Sparkia".
2. En el flujo, deja activa la **medición mejorada** y comprueba que esté marcado "Cambios de página según eventos del historial del navegador". Sin eso, las navegaciones internas de Next.js (`<Link>`) no cuentan como páginas vistas.
3. Copia el ID de medición `G-XXXXXXX`. En Vercel, crea `NEXT_PUBLIC_GA_ID` **solo en Production**, para que las previews no ensucien los datos, y vuelve a desplegar.
4. Comprueba con Admin → DebugView o con el informe "Tiempo real": abre la web, toca "Reserva la demo gratis" y un botón de WhatsApp. Deben llegar `page_view`, `clic_demo` y `clic_whatsapp`. `Analytics.tsx` ya los envía, con los parámetros `ubicacion` y `texto`.
5. En Admin → Eventos, marca `clic_demo` y `clic_whatsapp` como **eventos clave** (conversiones).
6. En Admin → Definiciones personalizadas, registra `ubicacion` y `texto` como dimensiones de evento, para ver desde qué página y qué botón llega cada contacto.
7. En Admin → Retención de datos, elige 14 meses (por defecto son 2).
8. En Admin → Vinculaciones de productos → Search Console, vincula la propiedad del paso anterior. Así ves en GA las consultas de búsqueda junto a las conversiones.
9. Opcional: un filtro de tráfico interno para no contar tus propias visitas. Tu IP doméstica puede cambiar; si pasa, usa la extensión "Google Analytics Opt-out" en tu navegador.
10. El aviso de privacidad (`content/legal.ts:325`) ya menciona Google Analytics y sus cookies, así que no hace falta cambiar el texto. Hoy no hay banner de consentimiento; en Perú no es obligatorio para analítica agregada con aviso, pero tómalo como un riesgo a revisar, no como asesoría legal.

## Pendiente (no cubierto por esta auditoría)

- Recorrer con NVDA (Windows) y VoiceOver (iPhone) el flujo "portada → curso Kids → reservar demo".
- Pasar el Rich Results Test y el Schema Markup Validator sobre la portada, Kids y una guía.
- Revisar el contraste de los 26 a 72 nodos que axe marcó como "incompletos" por fondos con degradado o imagen. Son sobre todo textos sobre degradados del hero y de la llamada final, y hay que comprobarlos a ojo.
- Volver a medir Lighthouse en móvil después de corregir H5, y con datos de campo de CrUX o GA4 cuando haya tráfico.

## Estado tras correcciones (20 de diciembre de 2026)

Se corrigieron H3 a H15 en el código de `web/` y se publicaron en producción (`main`, despliegue de Vercel). H1 y H2 ya estaban resueltos en Vercel antes de esta tanda: redirección 308 del dominio antiguo y variables `NEXT_PUBLIC_GA_ID` y `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` en Production.

### Qué se hizo

| # | Corrección | Commit |
|---|---|---|
| H3 | `.price-note` usa `--ink-muted` (4,89:1) y pasa de 11 a 13 px | `8c20f6b` |
| H4 | El botón del menú va antes del `<nav>` en el DOM (`order: 1` mantiene su sitio visual). Escape cierra el menú y devuelve el foco al botón. Test con Testing Library | `40ab5de` |
| H5 | `RevealObserver` lee todas las posiciones antes de escribir clases (ya no fuerza un recálculo de estilos por elemento). Sin `backdrop-filter` en la cabecera por debajo de 760 px. `gtag.js` se carga con `lazyOnload`; el stub de `gtag` sigue encolando `page_view` y los clics | `e27cd43`, `f63da99` |
| H6 | Las guías muestran "Por Gustavo Ugarte, instructor de Sparkia Academy", la fecha de actualización si difiere, y `Article.author` es una `Person` | `1f5682d` |
| H7 | Nueva página `/cursos` (centro de cursos con las 5 landings, `ItemList` y migas). La miga "Cursos" de las landings apunta a `/cursos` y entra en `BreadcrumbList`. Enlace "Todos los cursos" en el pie. Incluida en el sitemap (15 URLs) | `32e9f7c` |
| H8 | Sin `alternates` en el layout: la 404 ya no hereda canonical a la portada y tiene descripción propia | `4a7b1e4` |
| H9 | Sin `hreflang` en metadatos ni sitemap, sin `Host` en `robots.txt` | `4a7b1e4` |
| H10 | Todos los títulos caben en 60 caracteres con " \| Sparkia Academy" (landings, guías, índice de guías, portada) | `4a7b1e4` |
| H11 | Nodo `WebSite` en la portada y logo `/logo-512.png` (512×512) en `EducationalOrganization` | `1f5682d` |
| H12 | Kickers y `.mini-title` escritos en minúscula normal y en mayúsculas solo con `text-transform` | `1db77a8` |
| H13 | `html { scroll-padding-top: 90px }` sustituye a `scroll-margin-top` en `[id]` (no se suman) | `f907bfd` |
| H14 | `app/favicon.ico` con 16, 32 y 48 px | `1f5682d` |
| H15 | ADR `docs/adr/0001-allow-ai-crawlers.md`: se permiten los crawlers de IA | `c526d03` |

Además:

- Base de tests con Vitest, jsdom y Testing Library (`pnpm test`, 25 tests): longitud de títulos, canonical sin hreflang, sitemap sin duplicados y con `/cursos`, robots sin `Host`, datos estructurados (logo PNG, `WebSite`, autor `Person`) y teclado del menú móvil. Los tests del menú fallan con el `Header` anterior.
- `fix(build)` (`2354c35`): tras el primer despliegue, producción servía el CSS antiguo (mismo nombre de chunk en `/_next/static/immutable/` y contenido del día anterior) aunque HTML y JS eran nuevos. Se desactivó `turbopackFileSystemCacheForBuild` en `next.config.ts` y el siguiente despliegue sirvió el CSS correcto. La causa exacta (caché de build restaurada o activo inmutable que no se volvió a subir) no está confirmada.

### Verificación en producción

- La portada contiene `<meta name="google-site-verification" …>` y carga `gtag/js?id=G-3L3Q7NM9WZ`; con puppeteer se vio la petición `g/collect` con `page_view` y el evento `clic_whatsapp` en `dataLayer`.
- `/cursos` responde 200 con su canonical; `/favicon.ico` y `/logo-512.png` responden 200; el sitemap tiene 15 URLs, incluye `/cursos` y no tiene `hreflang`; `robots.txt` ya no tiene `Host`.
- axe (móvil, 390 px, WCAG 2.2 A/AA y buenas prácticas): **0 violaciones** en `/`, `/cursos`, Kids, Teens, Clases particulares, una guía y la 404 (antes: contraste de `.price-note` en 6 páginas).
- Teclado: Tab llega al botón "Abrir menú", Enter + Tab lleva a "Kids" y Escape devuelve el foco al botón.

### Lighthouse móvil antes y después

Las mediciones de laboratorio en este equipo varían mucho con la carga de la máquina (Lighthouse informa un `benchmarkIndex` entre 400 y 2.700 en la misma sesión). Por eso la comparación fiable es la A/B local: `main` anterior y la rama corregida, compiladas con `pnpm build && pnpm start` y medidas de forma intercalada en las mismas condiciones.

**A/B local (mediana de 3 a 4 pasadas; P = rendimiento, A = accesibilidad):**

| Página | Antes P / A · TBT | Después P / A · TBT |
|---|---|---|
| Portada | 73 / 96 · 1.440 ms | 93 / 100 · 315 ms |
| Teens | 82 / 96 · 695 ms | 93 / 100 · 314 ms |
| Guía Scratch o Python | 91 / 100 · 391 ms | 93 / 100 · 315 ms |

LCP sin cambios relevantes (1,0 a 1,6 s) y CLS 0 en todas.

**Producción tras las correcciones (2 pasadas con `benchmarkIndex` ≈ 2.200, GA4 ya activo):**

| Página | Auditoría 19/12 P / A · TBT | Ahora P / A · TBT · LCP |
|---|---|---|
| Portada | 73 / 96 · 1.210 ms | 87–90 / 100 · 380–450 ms · 1,7–2,2 s |
| Kids | 93 / 96 · 310 ms | 90–93 / 100 · 300–420 ms · 1,3–1,4 s |
| Teens | 80 / 96 · 680 ms | 89 / 100 · 430 ms · 1,2 s |

Buenas prácticas y SEO siguen en 100. Con el equipo cargado, producción llegó a dar TBT de 2,3 a 3,9 s en la portada: no son comparables con estas cifras. GA4 añade unos 187 KB de JavaScript de terceros; con carga diferida su efecto en TBT queda dentro del ruido (pasadas con y sin GA bloqueado: 260–540 ms frente a 285–370 ms).

### Pendiente

- **Search Console**: volver a enviar `sitemap.xml` (ahora 15 URLs) y solicitar la indexación de `/cursos` además de la lista de arriba. Verificar la propiedad si aún no se pulsó "Verificar".
- **GA4**: marcar `clic_demo` y `clic_whatsapp` como eventos clave, registrar `ubicacion` y `texto` como dimensiones y filtrar el tráfico interno. Durante la verificación se enviaron desde un navegador sin interfaz unas pocas visitas y un `clic_whatsapp` de prueba (20/12, madrugada).
- **Datos de campo**: enviar Web Vitals con `useReportWebVitals` a GA4 y revisar el informe de Core Web Vitals cuando haya tráfico. El presupuesto sigue siendo INP ≤ 200 ms en p75 y TBT de laboratorio ≤ 300 ms; la portada está cerca.
- **H5, siguiente paso si los datos de campo lo piden**: servir las ilustraciones SVG grandes como `<img>` (no se hizo: con lo anterior ya bajó el TBT y requiere revisar estilos de las ilustraciones).
- **Build**: confirmar con Vercel la causa del CSS antiguo. Si se reactiva la caché de build de Turbopack, comprobar después de cada despliegue que el CSS servido es el nuevo.
- **Calidad**: no hay CI; `pnpm lint`, `pnpm test` y `pnpm build` solo se ejecutan en local. Conviene un workflow de GitHub Actions y commitlint.
- Sigue pendiente lo que la auditoría no cubrió: lector de pantalla real (NVDA, VoiceOver), Rich Results Test sobre portada, `/cursos`, Kids y una guía, y revisión manual de los 27 a 73 nodos "incompletos" de axe sobre degradados.
- Fuera de `web/`: las piezas que citaban el dominio antiguo (H1) se revisan aparte.
