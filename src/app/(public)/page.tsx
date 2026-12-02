import { HomeAssetSections } from "@/components/home/home-asset-sections";
import { HomeHero } from "@/components/home/home-hero";
import { parseTripSearch, singleParam, type HomeSearchParams } from "@/features/home/trip-search";

export default async function HomePage({ searchParams }: Readonly<{ searchParams: Promise<HomeSearchParams> }>) {
  const query = await searchParams;
  const search = parseTripSearch(query);

  return (
    <>
      <HomeHero search={search} />
      <HomeAssetSections search={search}
        tripId={singleParam(query.trip)} storyId={singleParam(query.story)}
        showComparison={query.compare === "1"} showJournal={query.journal === "1"}
        showAutumnCollection={query.collection === "autumn"} />
    </>
  );
}
