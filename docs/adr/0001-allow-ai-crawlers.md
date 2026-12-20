# ADR 0001: permitir los crawlers de IA

- Estado: aceptado
- Fecha: 2026-12-20
- Origen: hallazgo H15 de `docs/auditoria-seo-accesibilidad-2026-12.md`

## Contexto

`src/app/robots.ts` permite todo (`User-agent: *`, `Allow: /`). Eso incluye los crawlers de entrenamiento y de respuesta de IA: GPTBot y OAI-SearchBot (OpenAI), ClaudeBot y Claude-SearchBot (Anthropic), Google-Extended (Gemini), PerplexityBot y CCBot. Hasta ahora no estaba documentado si era una decisión o un valor por defecto.

La web es el canal de captación de una academia pequeña. Las guías (`/guias/*`) existen para responder dudas de madres, padres y estudiantes y ganar confianza. No hay contenido de pago ni datos personales en páginas públicas.

## Decisión

Se permite el rastreo a todos los crawlers, incluidos los de IA. No se publica `llms.txt`, porque ningún buscador ni asistente lo usa de forma documentada.

## Consecuencias

- Las guías y las landings pueden aparecer citadas en AI Overviews, ChatGPT, Claude, Perplexity y similares, que es tráfico y notoriedad para una marca nueva.
- El contenido puede usarse para entrenar modelos sin compensación. Para una academia que quiere ser citada, el beneficio pesa más.
- Bloquear Google-Extended no afecta a Google Search, así que la decisión se puede revertir sin coste SEO.

## Cuándo revisarla

- Si se publica contenido de pago o material de clase en la web.
- Si el tráfico de crawlers de IA genera coste en Vercel o un pico en los logs.
- Si aparecen copias del contenido que compiten en buscadores.

Para revertirla, añadir en `robots.ts` una regla `disallow: "/"` por cada `userAgent` de entrenamiento (GPTBot, ClaudeBot, Google-Extended, CCBot) manteniendo `allow` para los de búsqueda.
