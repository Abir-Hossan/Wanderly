import { Star } from "lucide-react";

import { AssetImage } from "@/components/shared/asset-image";
import { Card, CardContent } from "@/components/ui/card";
import type { WanderlyImage } from "@/config/images";

type TestimonialCardProps = {
  name: string;
  traveler: string;
  destination: string;
  quote: string;
  image: WanderlyImage;
};

export function TestimonialCard({ name, traveler, destination, quote, image }: Readonly<TestimonialCardProps>) {
  return (
    <Card className="bg-background">
      <CardContent className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="sr-only">Sample rating: 5 out of 5 stars</span>
          <span aria-hidden="true" className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="size-3.5 fill-accent text-primary" />)}
          </span>
          <p className="text-xs text-muted-foreground">{destination} · Sample</p>
        </div>
        <blockquote className="mb-4 mt-3 flex-1 text-sm leading-relaxed">
          <p>“{quote}”</p>
        </blockquote>
        <div className="flex items-center gap-3 border-t border-border pt-3">
          <AssetImage image={image} sizes="42px" decorative className="size-10.5 shrink-0 rounded-full object-cover" />
          <div>
            <p className="text-sm font-bold">{name}</p>
            <p className="text-xs text-muted-foreground">{traveler}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
