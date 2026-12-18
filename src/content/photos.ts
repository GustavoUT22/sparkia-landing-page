import type { CourseId } from "./courses";

export type PhotoAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};

export const photos = {
  hero: {
    src: "/fotos/hero-nino-laptop.webp",
    alt: "Niño sonriente usando su laptop en casa",
    width: 1600,
    height: 900,
    position: "26% 50%",
  },
  kids: {
    src: "/fotos/nina-clase-online.webp",
    alt: "Niña con audífonos sonriendo frente a su laptop en casa",
    width: 1600,
    height: 1067,
    position: "70% 35%",
  },
  teens: {
    src: "/fotos/adolescente-programando.webp",
    alt: "Adolescente concentrado trabajando en su computadora en casa",
    width: 1600,
    height: 1068,
    position: "35% 40%",
  },
  uni: {
    src: "/fotos/joven-laptop.webp",
    alt: "Joven estudiando con su laptop en casa",
    width: 1600,
    height: 1047,
    position: "55% 35%",
  },
  family: {
    src: "/fotos/madre-hija-laptop.webp",
    alt: "Madre acompañando a su hija mientras usa la laptop en casa",
    width: 1600,
    height: 1067,
    position: "50% 40%",
  },
  onlineClass: {
    src: "/fotos/nino-videollamada.webp",
    alt: "Niño en una videollamada desde el escritorio de su casa",
    width: 1600,
    height: 1067,
    position: "60% 55%",
  },
  benefits: {
    src: "/fotos/nino-saludando-clase.webp",
    alt: "Niño saludando con alegría frente a una pantalla en casa",
    width: 1600,
    height: 1068,
    position: "40% 35%",
  },
} satisfies Record<string, PhotoAsset>;

export const coursePhotos: Record<CourseId, PhotoAsset> = {
  kids: photos.kids,
  teens: photos.teens,
  uni: photos.uni,
};
