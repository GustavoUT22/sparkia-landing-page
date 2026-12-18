import Image from "next/image";

import type { PhotoAsset } from "@/content/photos";

type PhotoProps = {
  photo: PhotoAsset;
  sizes: string;
  className?: string;
  preload?: boolean;
};

export function Photo({ photo, sizes, className, preload = false }: PhotoProps) {
  return (
    <div className={`photo-frame ${className ?? ""}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
    </div>
  );
}
