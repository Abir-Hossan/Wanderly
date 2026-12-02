import Link from "next/link";
import { notFound } from "next/navigation";

import { PackageCard } from "@/components/packages/package-card";
import { MediaGallery } from "@/components/shared/media-gallery";
import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { Button } from "@/components/ui/button";
import { destinations, getDestination, packages } from "@/config/catalog";
import { pageMetadata, privateRobots } from "@/config/seo";

type DestinationProps = Readonly<{ params: Promise<{ slug: string }> }>;

export function generateStaticParams() {
  return destinations.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: DestinationProps) {
  const destination = getDestination((await params).slug);
  return destination ? pageMetadata({ path: `/destinations/${destination.id}`, title: destination.title,
    description: destination.description, image: destination.image }) : { robots: privateRobots };
}

export default async function DestinationPage({ params }: DestinationProps) {
  const destination = getDestination((await params).slug);
  if (!destination) notFound();
  const trips = packages.filter((item) => item.destination === destination.id);
  const featured = trips[0];

  return <>
    <PageIntro title={destination.title} current={destination.title} eyebrow={destination.region}
      ancestors={[{ label: "Destinations", href: "/destinations" }]} description={destination.description} />
    <div className="page-container grid gap-8 pb-16">
      <MediaGallery main={destination.image} supporting={destination.extras} />
      <DetailBlock title={`Explore ${destination.title}`}>
        <p>{destination.description}</p>
        <h3 className="mb-2 mt-4 font-sans font-bold text-foreground">Popular experiences</h3>
        <ul className="list-disc space-y-2 ps-5">{destination.experiences.map((item) => <li key={item}>{item}</li>)}</ul>
        {featured && <Button asChild className="mt-5"><Link href={`/booking/${featured.id}`}>Request a booking</Link></Button>}
      </DetailBlock>
      {trips.length > 0 && <section aria-labelledby="destination-trips">
        <h2 id="destination-trips" className="mb-5 text-3xl font-bold">Related travel packages</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => <PackageCard key={trip.id} {...trip} href={`/packages/${trip.id}`} />)}
        </div>
      </section>}
    </div>
  </>;
}
