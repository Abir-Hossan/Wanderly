import Image from "next/image";

import type { WanderlyImage } from "@/config/images";

type AssetImageProps = {
  image: WanderlyImage;
  sizes: string;
  className?: string;
  decorative?: boolean;
  preload?: boolean;
};

export const gridImageSizes = "(min-width: 1280px) 380px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 92vw";

export function AssetImage({ image, sizes, className, decorative = false, preload = false }: Readonly<AssetImageProps>) {
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={decorative ? "" : image.alt}
      className={className}
      sizes={sizes}
      preload={preload}
    />
  );
}
