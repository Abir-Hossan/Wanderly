import { PackageCard } from "@/components/packages/package-card";
import { CatalogForm, FilterSelect, filterOptions } from "@/components/shared/catalog-form";
import { EmptyState, PageIntro, Pagination } from "@/components/shared/page-frame";
import { Input } from "@/components/ui/input";
import { destinations, packages } from "@/config/catalog";
import { publicPageMetadata } from "@/config/seo";
import { paginate } from "@/features/catalog/filters";
import { packageRegions, packageResults } from "@/features/catalog/package-results";
import { tripSearchParams, type HomeSearchParams } from "@/features/home/trip-search";

export const metadata = publicPageMetadata("/packages");

export default async function PackagesPage({ searchParams }: Readonly<{ searchParams: Promise<HomeSearchParams> }>) {
  const query = await searchParams;
  const { search, category, sort, destination, price, duration, region, results } = packageResults(query);
  const pager = paginate(results, query, 4);
  const tripQuery = tripSearchParams(search);

  return (
    <>
      <PageIntro current="Travel Packages" title="Curated Travel Packages" description="Compare itineraries by duration, pace, and sample pricing. Every package includes vetted stays, local transfers, and trip support." />
      <section className="page-container grid items-start gap-6 pb-16 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]" aria-label="Package results">
        <CatalogForm path="/packages" query={search.destination} placeholder="Kyoto, Alpine, Ubud…" vertical>
          <FilterSelect name="destination" label="Destination" value={destination}
            options={[{ value: "", label: "All destinations" }, ...destinations.map((item) => ({ value: item.id, label: item.title }))]} />
          <details open={Boolean(search.departure || search.returnDate || query.travelers)} className="rounded-md border border-border px-3">
            <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">Travel dates and travelers</summary>
            <div className="grid gap-3 pb-3">
              <label className="grid gap-1 text-sm font-semibold">Departure date<Input name="departureFrom" type="date" defaultValue={search.departure} /></label>
              <label className="grid gap-1 text-sm font-semibold">Return date<Input name="returnBy" type="date" defaultValue={search.returnDate} /></label>
              <FilterSelect name="travelers" label="Travelers" value={query.travelers ? String(search.travelers) : ""}
                options={[{ value: "", label: "Any group" }, ...[1, 2, 3, 4].map((count) => ({ value: String(count), label: String(count) }))]} />
            </div>
          </details>
          <FilterSelect name="region" label="Region" value={region} options={filterOptions("All regions", Array.from(packageRegions.keys()))} />
          <FilterSelect name="category" label="Category" value={category} options={filterOptions("All categories", Array.from(new Set(packages.map((item) => item.category))))} />
          <label className="grid gap-1 text-sm font-semibold">Maximum sample price (USD)<Input name="maxPrice" type="number" min={0} max={999999} defaultValue={price} /></label>
          <FilterSelect name="maxDays" label="Duration" value={duration} options={[{ value: "", label: "Any duration" }, { value: "7", label: "Up to 7 days" }, { value: "9", label: "Up to 9 days" }, { value: "14", label: "Up to 14 days" }]} />
          <FilterSelect name="sort" label="Sort by" value={sort} options={[{ value: "", label: "Popularity" }, { value: "price", label: "Price: low to high" }, { value: "duration", label: "Shortest first" }, { value: "name", label: "Name" }]} />
        </CatalogForm>
        <div className="min-w-0">
          <p className="mb-4 rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground">
            Showing {pager.items.length} of {results.length} journeys (sample rates)
            {query.travelers ? ` · ${search.travelers} travelers requested` : ""}
          </p>
          {results.length ? <div className="grid gap-6 sm:grid-cols-2">
            {pager.items.map((trip) => <PackageCard key={trip.id} {...trip} imageSizes="(min-width: 1280px) 444px, (min-width: 1024px) 34vw, (min-width: 640px) 46vw, 94vw" href={`/packages/${trip.id}${tripQuery.size ? `?${tripQuery}` : ""}`} />)}
          </div> : <EmptyState title="No packages match" description={search.invalidRange ? "Choose a valid return date on or after departure." : "Try changing the search or clearing filters."} href="/packages" label="Reset filters" />}
          <Pagination path="/packages" query={query} {...pager} />
        </div>
      </section>
    </>
  );
}
