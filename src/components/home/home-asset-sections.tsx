import Link from "next/link";

import { DestinationCard } from "@/components/destinations/destination-card";
import { PackageCard } from "@/components/packages/package-card";
import { AssetImage } from "@/components/shared/asset-image";
import { Button } from "@/components/ui/button";
import { homeDestinations, homePackages, homeStories, homeTestimonials } from "@/config/home-content";
import { images } from "@/config/images";
import { selectFeaturedTrips, tripSearchParams, type TripSearch } from "@/features/home/trip-search";

import { BlogCard } from "./blog-card";
import { homeCardGrid, HomePreview, JourneyComparison } from "./home-previews";
import { Newsletter } from "./newsletter";
import { SectionHeading } from "./section-heading";
import { TestimonialCard } from "./testimonial-card";
import { TravelStandard } from "./travel-standard";

type HomeAssetSectionsProps = {
  search: TripSearch;
  tripId: string;
  storyId: string;
  showComparison: boolean;
  showJournal: boolean;
  showAutumnCollection: boolean;
};

export function HomeAssetSections({ search, tripId, storyId, showComparison, showJournal, showAutumnCollection }: Readonly<HomeAssetSectionsProps>) {
  const trips = selectFeaturedTrips(search);
  const tripPreview = homePackages.find((trip) => trip.id === tripId);
  const storyPreview = homeStories.find((story) => story.id === storyId);

  const retainedSearch = tripSearchParams(search);
  const packageResultsHref = retainedSearch.size ? `/?${retainedSearch}#packages` : "/#packages";

  return (
    <>
      <section id="destinations" aria-labelledby="destination-title" className="page-container scroll-mt-6 py-12 sm:py-16">
        <SectionHeading id="destination-title" eyebrow="Signature Regions"
          supporting="Hand-vetted routes across islands, alpine valleys, and historic cities. Starting rates shown are sample estimates per person.">
          Explore Popular Destinations
        </SectionHeading>
        <div className={homeCardGrid}>
          {homeDestinations.map((destination) => (
            <DestinationCard key={destination.id} {...destination}
              href={`/destinations/${destination.id}`} />
          ))}
        </div>
      </section>

      <section id="packages" aria-labelledby="package-title" className="scroll-mt-6 bg-surface">
        <div className="page-container py-12 sm:py-16">
          <SectionHeading id="package-title" eyebrow="Curated Itineraries"
            link={{ label: "Compare all journeys", href: "/?compare=1#journey-comparison" }}>
            Handpicked Experiences
          </SectionHeading>
          {search.submitted && (
            <p className="mb-5 text-sm text-muted-foreground">
              {search.invalidRange
                ? "Choose a valid return date on or after departure."
                : `${trips.length} sample ${trips.length === 1 ? "journey" : "journeys"}${search.destination ? ` for ${search.destination}` : ""}. ${search.travelers} ${search.travelers === 1 ? "traveler" : "travelers"} selected. Availability and party size are confirmed during booking.`}
              {" "}<Link href="/#packages" className="font-semibold text-primary underline">Clear search</Link>
            </p>
          )}
          <div className={homeCardGrid}>
            {trips.map((trip) => {
              return <PackageCard key={trip.id} {...trip} href={`/packages/${trip.id}${retainedSearch.size ? `?${retainedSearch}` : ""}`} />;
            })}
          </div>
          {showComparison && <JourneyComparison />}
          {tripPreview && (
            <HomePreview id="journey-preview" title={tripPreview.title} closeHref={packageResultsHref}>
              <p>{tripPreview.overview}</p>
              <p>{tripPreview.duration} · Sample price {tripPreview.samplePrice} per person.</p>
            </HomePreview>
          )}
        </div>
      </section>

      <TravelStandard />

      <section id="about" aria-labelledby="philosophy-title" className="scroll-mt-6 bg-surface">
        <div className="page-container grid items-center gap-8 py-12 sm:py-16 md:grid-cols-[2fr_3fr]">
          <AssetImage image={images.experience_travel_story} sizes="(min-width: 1280px) 474px, (min-width: 768px) 38vw, 92vw"
            className="aspect-3/4 w-full rounded-lg object-cover" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our Philosophy</p>
            <h2 id="philosophy-title" className="mt-3 max-w-md text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.12]">
              Travel designed for depth, not a checklist.
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>Most itineraries rush you from landmark to landmark. Wanderly builds journeys around the quiet hours in between, from morning ferries across misty fjords to long lunches in neighborhood trattorias and evenings in locally owned guesthouses.</p>
              <p>Whether you are traveling solo for the first time or coordinating a multi-generational family trip, we handle the transfers and logistics so you can stay present.</p>
            </div>
            <Button asChild variant="outline" className="mt-6"><Link href="/about">Read our approach</Link></Button>
          </div>
        </div>
      </section>

      <section id="collection" aria-labelledby="season-title" className="scroll-mt-6 bg-background">
        <div className="page-container py-12 sm:py-16">
          <div className="on-dark relative isolate flex min-h-80 items-center overflow-hidden rounded-lg bg-primary px-6 py-10 text-white sm:min-h-[24.5rem] sm:px-12">
            <AssetImage image={images.promotion_autumn_mediterranean} sizes="(min-width: 1280px) 1184px, 94vw" decorative
              className="absolute inset-0 -z-20 size-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary/82" />
            <div className="max-w-xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/90">Seasonal Collection</p>
              <h2 id="season-title" className="max-w-md text-3xl font-bold sm:text-[2.75rem] sm:leading-[1.12]">Autumn on the Mediterranean Coast</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/90">Explore September and October journeys across Italy, Greece, and Portugal, with private coastal transfers and flexible date changes on select departures.</p>
              <Button asChild variant="accent" className="mt-6">
                <Link href={showAutumnCollection ? "#newsletter" : "/?collection=autumn#autumn-preview"}>
                  {showAutumnCollection ? "Get seasonal updates" : "Explore Autumn Journeys"}
                </Link>
              </Button>
            </div>
          </div>
          {showAutumnCollection && (
            <HomePreview id="autumn-preview" title="Autumn journey preview" closeHref="/#collection">
              <p>The seasonal collection features Italy, Greece, and Portugal. Subscribe for updates on confirmed departure dates and routes.</p>
            </HomePreview>
          )}
        </div>
      </section>

      <section aria-labelledby="testimonial-title" className="bg-surface">
        <div className="page-container py-12 sm:py-16">
          <SectionHeading id="testimonial-title" eyebrow="Traveler Stories" supporting="Sample traveler reviews">
            Words from recent journeys
          </SectionHeading>
          <div className={homeCardGrid}>
            {homeTestimonials.map((testimonial) => <TestimonialCard key={testimonial.name} {...testimonial} />)}
          </div>
        </div>
      </section>

      <section id="journal" aria-labelledby="journal-title" className="page-container scroll-mt-6 py-12 sm:py-16">
        <SectionHeading id="journal-title" eyebrow="The Wanderly Journal"
          link={{ label: "All journal stories", href: "/blog" }}>
          Field notes &amp; travel inspiration
        </SectionHeading>
        <div className={homeCardGrid}>
          {homeStories.map((story) => <BlogCard key={story.id} {...story} href={`/blog/${story.id}`} />)}
        </div>
        {showJournal && (
          <HomePreview id="journal-index" title="All journal stories" closeHref="/#journal">
            <ul className="grid gap-2">
              {homeStories.map((story) => (
                <li key={story.id}>
                  <Link className="font-semibold text-primary underline" href={`/?story=${story.id}#story-preview`}>{story.title}</Link>
                </li>
              ))}
            </ul>
          </HomePreview>
        )}
        {storyPreview && (
          <HomePreview id="story-preview" title={storyPreview.title} closeHref="/#journal">
            <p>{storyPreview.synopsis}</p><p>{storyPreview.preview}</p>
          </HomePreview>
        )}
      </section>

      <Newsletter />
    </>
  );
}
