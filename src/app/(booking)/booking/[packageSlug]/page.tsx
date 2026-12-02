import { notFound } from "next/navigation";

import { BookingForm } from "@/components/booking/booking-form";
import { PageIntro } from "@/components/shared/page-frame";
import { getPackage } from "@/config/catalog";
import { createBooking } from "@/features/booking/actions";
import { todayUtc } from "@/features/booking/quote";
import { readProfile } from "@/features/customer/queries";
import { parseTripSearch, type HomeSearchParams } from "@/features/home/trip-search";
import { requireCustomer } from "@/lib/auth/customer";

export default async function BookingPage({ params, searchParams }: Readonly<{ params: Promise<{ packageSlug: string }>; searchParams: Promise<HomeSearchParams> }>) {
  const trip = getPackage((await params).packageSlug);
  if (!trip) notFound();
  const search = parseTripSearch(await searchParams);
  const earliest = todayUtc();
  const departure = search.departure >= earliest && search.departure <= "2099-12-31" ? search.departure : "";
  const query = new URLSearchParams({ ...(departure ? { departureFrom: departure } : {}), travelers: String(search.travelers) });
  const customer = await requireCustomer(`/booking/${trip.id}?${query}`);
  const profile = await readProfile(customer.id);

  return <>
    <PageIntro current="Booking" title="Confirm Your Journey" ancestors={[{ label: "Packages", href: "/packages" }, { label: trip.title, href: `/packages/${trip.id}` }]} />
    <div className="page-container pb-16">
      <BookingForm trip={trip} defaults={{ name: customer.name, email: customer.email, phone: profile?.phone ?? "", travelers: search.travelers, departure }}
        earliest={earliest} requestKey={crypto.randomUUID()} action={createBooking.bind(null, trip.id)} />
    </div>
  </>;
}
