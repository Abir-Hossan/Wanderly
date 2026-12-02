import { AssetImage } from "@/components/shared/asset-image";
import type { WanderlyImage } from "@/config/images";

export function MediaGallery({ main, supporting = [] }: Readonly<{ main: WanderlyImage; supporting?: readonly WanderlyImage[] }>) {
  return (
    <div aria-label="Image gallery" className={supporting.length ? "grid gap-4 md:grid-cols-[2fr_1fr]" : undefined}>
      <AssetImage image={main} sizes={supporting.length ? "(min-width: 768px) 60vw, 94vw" : "(min-width: 1280px) 1184px, 94vw"}
        className="aspect-[16/10] w-full rounded-lg object-cover" />
      {supporting.length > 0 && <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
        {supporting.map((image) => <AssetImage key={image.src} image={image} sizes="(min-width: 768px) 32vw, 94vw"
          className="aspect-video h-full w-full rounded-lg object-cover" />)}
      </div>}
    </div>
  );
}
