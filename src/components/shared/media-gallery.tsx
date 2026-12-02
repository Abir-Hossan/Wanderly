import { AssetImage } from "@/components/shared/asset-image";
import type { WanderlyImage } from "@/config/images";

export function MediaGallery({ main, supporting = [] }: Readonly<{ main: WanderlyImage; supporting?: readonly WanderlyImage[] }>) {
  return (
    <div aria-label="Image gallery" className={supporting.length ? "grid min-w-0 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-4" : undefined}>
      <AssetImage image={main} sizes={supporting.length ? "(min-width: 1280px) 780px, (min-width: 1024px) 60vw, 94vw" : "(min-width: 1280px) 1184px, 94vw"}
        className="aspect-[16/10] w-full rounded-lg object-cover" />
      {supporting.length > 0 && <div className="grid grid-cols-2 content-start gap-3 lg:grid-cols-1">
        {supporting.map((image) => <AssetImage key={image.src} image={image} sizes="(min-width: 1280px) 385px, (min-width: 1024px) 30vw, 46vw"
          className="aspect-4/3 w-full rounded-lg object-cover" />)}
      </div>}
    </div>
  );
}
