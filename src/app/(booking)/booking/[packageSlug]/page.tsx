import { notFound } from "next/navigation";

import { BookingForm } from "@/components/booking/booking-form";
import { EmptyState, PageIntro } from "@/components/shared/page-frame";
import { getPackage } from "@/config/catalog";
import { createBooking } from "@/features/booking/actions";
import { readBookablePackage, readOpenDepartures } from "@/features/catalog/queries.server";
import { todayUtc } from "@/features/booking/quote";
import { readProfile } from "@/features/customer/queries";
import { parseTripSearch, type HomeSearchParams } from "@/features/home/trip-search";
import { requireCustomer } from "@/lib/auth/customer";

export const metadata = { title: "Request a Booking", description: "Check departures and request your Wanderly trip." };

export default async function BookingPage({ params, searchParams }: Readonly<{ params: Promise<{ packageSlug: string }>; searchParams: Promise<HomeSearchParams> }>) {
  const trip = getPackage((await params).packageSlug);
  if (!trip) notFound();
  const search = parseTripSearch(await searchParams);
  const earliest = todayUtc();
  const departure = search.departure >= earliest && search.departure <= "2099-12-31" ? search.departure : "";
  const query = new URLSearchParams({ ...(departure ? { departureFrom: departure } : {}), travelers: String(search.travelers) });
  const customer = await requireCustomer(`/booking/${trip.id}?${query}`);
  const stored = await readBookablePackage(trip.id);
  const departures = stored ? await readOpenDepartures(stored.id) : [];
  const defaultDeparture = departures.find((slot) => slot.startsOn === departure && slot.available >= search.travelers)?.startsOn
    ?? departures.find((slot) => slot.available >= search.travelers)?.startsOn ?? "";
  const profile = await readProfile(customer.id);

  return <>
    <PageIntro current="Booking" title="Confirm Your Journey" ancestors={[{ label: "Packages", href: "/packages" }, { label: trip.title, href: `/packages/${trip.id}` }]} />
    <div className="page-container pb-16">
      {stored && departures.length ? (
        <BookingForm trip={{ ...trip, title: stored.title, days: stored.days, duration: `${stored.days} days`, price: Number(stored.price), fee: Number(stored.fee) }}
          defaults={{ name: customer.name, email: customer.email, phone: profile?.phone ?? "", travelers: search.travelers, departure: defaultDeparture }}
          departures={departures} requestKey={crypto.randomUUID()} action={createBooking.bind(null, trip.id)} />
      ) : <EmptyState title="No bookable departures" description="This package has no open dates at the moment." href="/packages" label="Explore packages" />}
    </div>
  </>;
}
