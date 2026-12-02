import Link from "next/link";

import { AssetImage } from "@/components/shared/asset-image";
import { Button } from "@/components/ui/button";
import { images } from "@/config/images";
import type { TripSearch } from "@/features/home/trip-search";

import { SearchPanel } from "./search-panel";

export function HomeHero({ search }: Readonly<{ search: TripSearch }>) {
  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden bg-primary text-white">
      <AssetImage image={images.homepage_hero_background} sizes="100vw" decorative preload
        className="absolute inset-0 -z-20 size-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-foreground/95 via-foreground/84 to-primary/55" />
      <div className="page-container flex flex-col justify-between gap-8 pb-7 pt-12 sm:gap-10 sm:pb-8 md:pt-20 xl:min-h-[47.75rem] xl:pt-42">
        <div className="on-dark max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/90">Curated Editorial Travel</p>
          <h1 id="home-title" className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Discover the World,<br className="hidden sm:block" />{" "}One Journey at a Time.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
            Explore extraordinary destinations, unforgettable experiences, and thoughtfully curated journeys.
          </p>
          <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
            <Button asChild variant="accent"><Link href="/destinations">Explore Destinations</Link></Button>
            <Button asChild variant="inverse"><Link href="/packages">Discover Packages</Link></Button>
          </div>
        </div>
        <div id="search" className="scroll-mt-6">
          <SearchPanel key={JSON.stringify(search)} action="/packages" initialSearch={search} />
        </div>
      </div>
    </section>
  );
}
