import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { AssetImage, gridImageSizes } from "@/components/shared/asset-image";
import { Card, CardContent } from "@/components/ui/card";
import type { WanderlyImage } from "@/config/images";

type BlogCardProps = {
  category: string;
  readingTime: string;
  title: string;
  synopsis: string;
  image: WanderlyImage;
  href?: string;
};

export function BlogCard({ category, readingTime, title, synopsis, image, href }: Readonly<BlogCardProps>) {
  return (
    <Card className="flex flex-col">
      <div className="aspect-4/3 overflow-hidden">
        <AssetImage image={image} sizes={gridImageSizes} className="size-full object-cover" />
      </div>
      <CardContent className="flex flex-1 flex-col">
        <p className="text-xs font-semibold text-primary">{category} · {readingTime}</p>
        <h3 className="mt-2 font-sans text-base font-bold">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{synopsis}</p>
        {href && (
          <Link href={href} aria-label={`Read ${title}`} className="mt-2 inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-semibold text-primary">
            Read story <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
