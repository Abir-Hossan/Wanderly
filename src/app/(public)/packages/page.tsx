import type { Metadata } from "next";

import { PackageCard } from "@/components/packages/package-card";
import { CatalogForm, FilterSelect, filterOptions } from "@/components/shared/catalog-form";
import { EmptyState, PageIntro, Pagination } from "@/components/shared/page-frame";
import { Input } from "@/components/ui/input";
import { packages } from "@/config/catalog";
import { filterLimit, matches, paginate, readFilter } from "@/features/catalog/filters";
import { parseTripSearch, tripSearchParams, type HomeSearchParams } from "@/features/home/trip-search";

export const metadata: Metadata = { title: "Travel Packages" };

export default async function PackagesPage({ searchParams }: Readonly<{ searchParams: Promise<HomeSearchParams> }>) {
  const query = await searchParams;
  const search = parseTripSearch(query);
  const category = readFilter(query, "category");
  const sort = readFilter(query, "sort");
  const destination = readFilter(query, "destination");
  const price = readFilter(query, "maxPrice");
  const duration = readFilter(query, "maxDays");
  const region = readFilter(query, "region");
  const priceLimit = filterLimit(price);
  const dayLimit = filterLimit(duration);
  const regions = new Map([["Asia", ["japan", "bali", "thailand"]], ["Europe", ["switzerland", "iceland"]], ["Islands", ["maldives", "bali", "thailand"]]]);
  const results = search.invalidRange ? [] : packages.filter((item) => matches(search.destination, `${item.title} ${item.location}`)
    && (!destination || item.destination === destination) && (!region || regions.get(region)?.includes(item.destination))
    && (!category || item.category === category) && (priceLimit === undefined || item.price <= priceLimit * 100)
    && (dayLimit === undefined || item.days <= dayLimit) && (search.windowDays === undefined || item.days <= search.windowDays));
  if (sort === "price") results.sort((a,b) => a.price - b.price);
  if (sort === "duration") results.sort((a,b) => a.days - b.days);
  if (sort === "name") results.sort((a,b) => a.title.localeCompare(b.title));
  const pager = paginate(results, query, 4);
  const tripQuery = tripSearchParams(search);

  return (
    <>
      <PageIntro current="Travel Packages" title="Curated Travel Packages" description="Compare itineraries by duration, pace, and sample pricing. Every package includes vetted stays, local transfers, and trip support." />
      <section className="page-container grid items-start gap-6 pb-16 lg:grid-cols-[17rem_minmax(0,1fr)]" aria-label="Package results">
        <CatalogForm path="/packages" query={search.destination} placeholder="Kyoto, Alpine, Ubud…" vertical>
          {destination && <input type="hidden" name="destination" value={destination} />}
          {search.departure && <input type="hidden" name="departureFrom" value={search.departure} />}
          {search.returnDate && <input type="hidden" name="returnBy" value={search.returnDate} />}
          {query.travelers && <input type="hidden" name="travelers" value={search.travelers} />}
          <FilterSelect name="region" label="Region" value={region} options={filterOptions("All regions", Array.from(regions.keys()))} />
          <FilterSelect name="category" label="Category" value={category} options={filterOptions("All categories", Array.from(new Set(packages.map((item) => item.category))))} />
          <label className="grid gap-1 text-sm font-semibold">Maximum sample price (USD)<Input name="maxPrice" type="number" min={0} max={999999} defaultValue={price} /></label>
          <FilterSelect name="maxDays" label="Duration" value={duration} options={[{ value: "", label: "Any duration" }, { value: "7", label: "Up to 7 days" }, { value: "9", label: "Up to 9 days" }, { value: "14", label: "Up to 14 days" }]} />
          <FilterSelect name="sort" label="Sort by" value={sort} options={[{ value: "", label: "Popularity" }, { value: "price", label: "Price: low to high" }, { value: "duration", label: "Shortest first" }, { value: "name", label: "Name" }]} />
        </CatalogForm>
        <div>
          <p className="mb-4 rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground">
            Showing {pager.items.length} of {results.length} journeys (sample rates)
            {query.travelers ? ` · ${search.travelers} travelers requested` : ""}
          </p>
          {results.length ? <div className="grid gap-6 sm:grid-cols-2">
            {pager.items.map((trip) => <PackageCard key={trip.id} {...trip} href={`/packages/${trip.id}${tripQuery.size ? `?${tripQuery}` : ""}`} />)}
          </div> : <EmptyState title="No packages match" description={search.invalidRange ? "Choose a valid return date on or after departure." : "Try changing the search or clearing filters."} href="/packages" label="Reset filters" />}
          <Pagination path="/packages" query={query} {...pager} />
        </div>
      </section>
    </>
  );
}
