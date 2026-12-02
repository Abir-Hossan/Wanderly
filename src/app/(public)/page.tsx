import { publicPageMetadata } from "@/config/seo";

import { HomeAssetSections } from "@/components/home/home-asset-sections";
import { HomeHero } from "@/components/home/home-hero";
import { StructuredData } from "@/components/shared/structured-data";
import { getSearchOrigin, siteName } from "@/config/site";
import { parseTripSearch, singleParam, type HomeSearchParams } from "@/features/home/trip-search";

export const metadata = publicPageMetadata("/");

export default async function HomePage({ searchParams }: Readonly<{ searchParams: Promise<HomeSearchParams> }>) {
  const query = await searchParams;
  const search = parseTripSearch(query);
  const siteUrl = getSearchOrigin();

  return (
    <>
      {siteUrl && <StructuredData data={{
        "@context": "https://schema.org", "@type": "Organization", name: siteName, url: siteUrl,
      }} />}
      <HomeHero search={search} />
      <HomeAssetSections search={search}
        tripId={singleParam(query.trip)} storyId={singleParam(query.story)}
        showComparison={query.compare === "1"} showJournal={query.journal === "1"}
        showAutumnCollection={query.collection === "autumn"} />
    </>
  );
}
