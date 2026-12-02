import Link from "next/link";
import { notFound } from "next/navigation";

import { TestimonialCard } from "@/components/home/testimonial-card";
import { PackageCard } from "@/components/packages/package-card";
import { WishlistControl } from "@/components/customer/wishlist-control";
import { MediaGallery } from "@/components/shared/media-gallery";
import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { getDestination, getPackage, packages, reviews } from "@/config/catalog";
import { pageMetadata, privateRobots } from "@/config/seo";
import { parseTripSearch, type HomeSearchParams } from "@/features/home/trip-search";

type PackageProps = Readonly<{ params: Promise<{ slug: string }>; searchParams: Promise<HomeSearchParams> }>;

export async function generateMetadata({ params }: Pick<PackageProps, "params">) {
  const trip = getPackage((await params).slug);
  return trip ? pageMetadata({ path: `/packages/${trip.id}`, title: trip.title,
    description: trip.overview, image: trip.image }) : { robots: privateRobots };
}

export default async function PackagePage({ params, searchParams }: PackageProps) {
  const trip = getPackage((await params).slug);
  if (!trip) notFound();
  const search = parseTripSearch(await searchParams);
  const destination = getDestination(trip.destination);
  const related = packages.filter((item) => item.id !== trip.id).sort((a,b) => Number(b.category === trip.category) - Number(a.category === trip.category)).slice(0, 3);
  const tripReviews = reviews.filter((review) => review.destination === destination?.title);
  const gallery = destination && destination.image.src !== trip.image.src ? [destination.image] : [];

  return <>
    <PageIntro title={trip.title} current={trip.title} eyebrow={trip.location}
      ancestors={[{ label: "Packages", href: "/packages" }]} description={`${trip.duration} · ${trip.pace} pace · Sample rating ${trip.rating}`} />
    <div className="page-container grid gap-8 pb-16">
      <Button asChild className="lg:hidden"><Link href="#package-booking">Check dates and book</Link></Button>
      <MediaGallery main={trip.image} supporting={gallery} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
        <div className="grid gap-5">
          <DetailBlock title="Journey Overview">
            <p>{trip.overview}</p>
            {destination && <Link className="mt-3 inline-block font-semibold text-primary underline" href={`/destinations/${destination.id}`}>Explore {destination.title}</Link>}
          </DetailBlock>
          <DetailBlock title="Day-by-Day Itinerary">
            <Accordion defaultOpen="day-1" items={trip.itinerary.map((activity, index) => ({
              id: `day-${index + 1}`, title: `Day ${index + 1}: ${activity}`,
              body: index === 0 ? "Arrive and settle into your accommodation. The final welcome arrangements depend on your departure." :
                index === trip.days - 1 ? "Check out and allow time for your onward journey." :
                  "The local planning team will confirm timing and meeting points before departure.",
            }))} />
          </DetailBlock>
          <div className="grid gap-5 sm:grid-cols-2">
            <DetailBlock title="What's Included"><ul className="list-disc space-y-2 ps-5">{trip.included.map((item) => <li key={item}>{item}</li>)}</ul></DetailBlock>
            <DetailBlock title="What's Excluded"><ul className="list-disc space-y-2 ps-5">{trip.excluded.map((item) => <li key={item}>{item}</li>)}</ul></DetailBlock>
          </div>
          <DetailBlock title="Travel Information & Pacing">
            <p>Travel pace: {trip.pace.toLowerCase()}. Contact the planning desk about accessibility, rooming, and route requirements before requesting a reservation.</p>
          </DetailBlock>
          <DetailBlock title="Traveler Reviews">
            <p className="mb-4">Sample rating {trip.rating}. {tripReviews.length ? "Illustrative traveler stories." : "Individual reviews for this journey are pending."}</p>
            {tripReviews.map((review) => <TestimonialCard key={review.name} {...review} />)}
          </DetailBlock>
        </div>
        <aside id="package-booking" className="grid min-w-0 scroll-mt-5 gap-4 rounded-lg border border-border bg-surface p-5 shadow-card sm:p-6 lg:sticky lg:top-5">
          <div>
            <p className="text-xs text-muted-foreground">Sample rate per person</p>
            <p className="font-display text-3xl font-bold text-primary">{trip.samplePrice}</p>
          </div>
          <form action={`/booking/${trip.id}`} method="get" className="grid gap-4">
            <label className="grid gap-1 text-sm font-semibold">Preferred departure<Input type="date" name="departureFrom" defaultValue={search.departure} /></label>
            <label className="grid gap-1 text-sm font-semibold">Travelers<Select name="travelers" defaultValue={String(search.travelers)}>
              {[1, 2, 3, 4].map((count) => <option key={count} value={count}>{count}</option>)}
            </Select></label>
            <Button type="submit">Continue to Booking</Button>
          </form>
          <WishlistControl slug={trip.id} />
        </aside>
      </div>
      <section aria-labelledby="related-trips">
        <h2 id="related-trips" className="mb-5 text-3xl font-bold">Related Journeys</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) =>
          <PackageCard key={item.id} {...item} href={`/packages/${item.id}`} />)}</div>
      </section>
    </div>
  </>;
}
