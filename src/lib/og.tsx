import { ImageResponse } from "next/og";

import { logoPaths } from "@/components/logo-paths";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "white",
          backgroundColor: "#1e1b4b",
          backgroundImage:
            "radial-gradient(circle at 82% 22%, rgba(124, 58, 237, 0.7), transparent 42%), linear-gradient(135deg, #1e1b4b 0%, #2e2370 60%, #5b21b6 100%)",
        }}
      >
        <svg width="318" height="100" viewBox="0 0 255.02 80">
          <g transform="translate(4 4) scale(0.72)">
            <rect x="47" y="10" width="6" height="16" rx="3" fill="#a78bfa" />
            <rect x="10" y="24" width="80" height="64" rx="24" fill="#a78bfa" />
            <path fill="#a3e635" d={logoPaths.antennaSpark} />
            <circle fill="#1e1b4b" cx="35" cy="54" r="8" />
            <path fill="#a3e635" d={logoPaths.eyeSpark} />
            <path d={logoPaths.smile} fill="none" stroke="#1e1b4b" strokeWidth="5" strokeLinecap="round" />
          </g>
          <path fill="#ffffff" d={logoPaths.word} />
          <path fill="#a3e635" d={logoPaths.ia} />
          <path fill="#a3e635" d={logoPaths.dot} />
          <path fill="#c9c3ff" d={logoPaths.academy} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "#a3e635",
              color: "#1e1b4b",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 48 ? 60 : 70,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#c9c3ff" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#a3e635" }} />
          <span>Clases online en vivo · Perú</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
