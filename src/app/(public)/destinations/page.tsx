import { DestinationCard } from "@/components/destinations/destination-card";
import { Newsletter } from "@/components/home/newsletter";
import { CatalogForm, FilterSelect, filterOptions } from "@/components/shared/catalog-form";
import { EmptyState, PageIntro, Pagination } from "@/components/shared/page-frame";
import { destinations } from "@/config/catalog";
import { publicPageMetadata } from "@/config/seo";
import { matches, paginate, readFilter } from "@/features/catalog/filters";
import type { HomeSearchParams } from "@/features/home/trip-search";

export const metadata = publicPageMetadata("/destinations");

const regions = Array.from(new Set(destinations.map((item) => item.regionFilter)));
const categories = Array.from(new Set(destinations.map((item) => item.category)));

export default async function DestinationsPage({ searchParams }: Readonly<{ searchParams: Promise<HomeSearchParams> }>) {
  const query = await searchParams;
  const q = readFilter(query, "q");
  const region = readFilter(query, "region");
  const category = readFilter(query, "category");
  const sort = readFilter(query, "sort");
  const results = destinations.filter((item) => matches(q, `${item.title} ${item.region} ${item.regionFilter}`)
    && (!region || item.regionFilter === region) && (!category || item.category === category));
  if (sort === "price") results.sort((a,b) => a.price - b.price);
  if (sort === "name") results.sort((a,b) => a.title.localeCompare(b.title));
  const pager = paginate(results, query, 3);

  return (
    <>
      <PageIntro current="Destinations" title="Destinations shaped by season and pace"
        description="Explore regions across Asia, Europe, and the Nordics, each paired with field-tested stays and transparent sample rates." dark />
      <section className="page-container py-12" aria-label="Destination results">
        <CatalogForm path="/destinations" query={q} placeholder="Search country or region">
          <FilterSelect name="region" label="Region" value={region} options={filterOptions("All regions", regions)} />
          <FilterSelect name="category" label="Category" value={category} options={filterOptions("All categories", categories)} />
          <FilterSelect name="sort" label="Sort by" value={sort} options={[{ value: "", label: "Featured" }, { value: "name", label: "Name" }, { value: "price", label: "Lowest sample price" }]} />
        </CatalogForm>
        <p className="my-5 text-sm text-muted-foreground">Showing {pager.items.length} of {results.length} destinations</p>
        {results.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pager.items.map((destination) => <DestinationCard key={destination.id} {...destination} href={`/destinations/${destination.id}`} />)}
        </div> : <EmptyState title="No destinations match" description="Clear a filter or search for a different region." href="/destinations" label="Reset filters" />}
        <Pagination path="/destinations" query={query} {...pager} />
      </section>
      <Newsletter />
    </>
  );
}
