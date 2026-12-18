"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export function Analytics() {
  useEffect(() => {
    if (!gaId) return;
    function alClic(e: MouseEvent) {
      const enlace = (e.target as HTMLElement | null)?.closest("a");
      if (!enlace || !window.gtag) return;
      const href = enlace.href;
      const evento = href.includes("forms.gle")
        ? "clic_demo"
        : href.includes("wa.me")
          ? "clic_whatsapp"
          : null;
      if (evento) {
        window.gtag("event", evento, {
          ubicacion: window.location.pathname,
          texto: enlace.textContent?.trim().slice(0, 60),
        });
      }
    }
    document.addEventListener("click", alClic);
    return () => document.removeEventListener("click", alClic);
  }, []);

  if (!gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  );
}
