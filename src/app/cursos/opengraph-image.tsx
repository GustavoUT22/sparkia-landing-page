import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Cursos de programación para niños, adolescentes y universitarios";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ eyebrow: "Cursos online en vivo", title: alt });
}
