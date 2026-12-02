import { Clock3, Star } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { AssetImage, gridImageSizes } from "@/components/shared/asset-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { WanderlyImage } from "@/config/images";

type PackageCardProps = {
  title: string;
  location: string;
  duration: string;
  samplePrice: string;
  rating: string;
  image: WanderlyImage;
  imageSizes?: string;
  href?: string;
  saveControl?: ReactNode;
};

export function PackageCard({ title, location, duration, samplePrice, rating, image, imageSizes = gridImageSizes, href, saveControl }: Readonly<PackageCardProps>) {
  return (
    <Card className="flex flex-col">
      <div className="relative aspect-4/3 overflow-hidden">
        <AssetImage image={image} sizes={imageSizes} className="size-full object-cover" />
        {saveControl && <div className="absolute end-3 top-3">{saveControl}</div>}
      </div>
      <CardContent className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge>{location}</Badge>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star aria-hidden="true" className="size-3 fill-accent text-primary" />
            <span className="sr-only">Sample rating </span>{rating}
          </p>
        </div>
        <h3 className="mt-2 font-sans text-base font-bold">{title}</h3>
        <p className="mb-4 mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock3 aria-hidden="true" className="size-4 shrink-0" />{duration}
        </p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-border pt-3">
          <p className="text-lg font-bold text-primary">
            <span className="block text-xs font-medium text-muted-foreground">Sample price</span>
            {samplePrice}
          </p>
          {href && <Button asChild size="compact"><Link href={href} aria-label={`View details for ${title}`}>View Details</Link></Button>}
        </div>
      </CardContent>
    </Card>
  );
}
