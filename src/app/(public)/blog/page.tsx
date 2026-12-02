import { publicPageMetadata } from "@/config/seo";

import { BlogCard } from "@/components/home/blog-card";
import { CatalogForm, FilterSelect, filterOptions } from "@/components/shared/catalog-form";
import { EmptyState, PageIntro } from "@/components/shared/page-frame";
import { articles } from "@/config/catalog";
import { matches, readFilter } from "@/features/catalog/filters";
import type { HomeSearchParams } from "@/features/home/trip-search";

export const metadata = publicPageMetadata("/blog");

export default async function BlogPage({ searchParams }: Readonly<{ searchParams: Promise<HomeSearchParams> }>) {
  const query = await searchParams;
  const q = readFilter(query, "q");
  const category = readFilter(query, "category");
  const results = articles.filter((item) => (!category || item.category === category) && matches(q, `${item.title} ${item.synopsis}`));
  return <>
    <PageIntro current="Journal" title="Field notes & travel inspiration" eyebrow="The Wanderly Journal" />
    <section className="page-container pb-16" aria-label="Journal stories">
      <CatalogForm path="/blog" query={q} placeholder="Search stories">
        <FilterSelect name="category" label="Category" value={category} options={filterOptions("All categories", articles.map((item) => item.category))} />
      </CatalogForm>
      <div className="mt-6">{results.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((item) => <BlogCard key={item.id} {...item} href={`/blog/${item.id}`} />)}
      </div> : <EmptyState title="No stories match" description="Try a different keyword or category." href="/blog" label="Clear filters" />}</div>
    </section>
  </>;
}
