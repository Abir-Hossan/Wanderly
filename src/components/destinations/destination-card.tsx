import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AssetImage, gridImageSizes } from "@/components/shared/asset-image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { WanderlyImage } from "@/config/images";

type DestinationCardProps = {
  id?: string;
  title: string;
  region: string;
  description: string;
  image: WanderlyImage;
  samplePrice: string;
  journeys?: number;
  href?: string;
};

export function DestinationCard({ id, title, region, description, image, samplePrice, journeys, href }: Readonly<DestinationCardProps>) {
  return (
    <Card id={id} className="group flex scroll-mt-6 flex-col transition-[transform,box-shadow] duration-(--duration-lift) focus-within:shadow-card hover:shadow-card motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none">
      <div className="aspect-4/3 overflow-hidden">
        <AssetImage image={image} sizes={gridImageSizes}
          className="size-full object-cover transition-transform duration-(--duration-lift) motion-safe:group-hover:scale-104 motion-reduce:transition-none" />
      </div>
      <CardContent className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{region}</p>
          {journeys !== undefined && <Badge>{journeys} {journeys === 1 ? "journey" : "journeys"}</Badge>}
        </div>
        <h3 className="mt-1 font-sans text-base font-bold">{title}</h3>
        <p className="mb-4 mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-border pt-3">
          <p className="text-sm font-bold text-primary">
            <span className="block text-xs font-medium text-muted-foreground">Sample from</span>
            {samplePrice}
          </p>
          {href && (
            <Link href={href} aria-label={`Explore ${title}`} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary">
              Explore <ArrowRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.75 motion-reduce:transition-none" />
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
