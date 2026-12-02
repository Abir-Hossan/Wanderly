import Link from "next/link";
import { BookingStatus } from "@/components/booking/booking-record";
import { CustomerNav } from "@/components/customer/customer-nav";
import { EmptyState, PageIntro } from "@/components/shared/page-frame";
import { Button } from "@/components/ui/button";
import { money } from "@/features/booking/quote";
import { readBookings } from "@/features/customer/queries";
import { requireCustomer } from "@/lib/auth/customer";

export const metadata = { title: "My Bookings", description: "Review your Wanderly booking history." };

export default async function MyBookingsPage() {
  const customer = await requireCustomer("/my-bookings");
  const rows = await readBookings(customer.id);
  return <>
    <PageIntro current="My Bookings" title="My Bookings" description="Track your trip requests, travel dates, and status." />
    <div className="page-container pb-16">
      <CustomerNav current="/my-bookings" />
      {rows.length > 0 ? <ul className="grid gap-4">
        {rows.map((row) => <li key={row.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5">
          <div><h2 className="mb-2 text-xl font-bold">{row.packageTitle}</h2><BookingStatus status={row.status} />
            <p className="mt-2 text-sm text-muted-foreground">{row.departure} to {row.returnDate} · {row.travelers} travelers · {money(row.total)} sample total</p></div>
          <Button asChild variant="outline"><Link href={`/my-bookings/${row.id}`}>View booking</Link></Button>
        </li>)}
      </ul> : <EmptyState title="No bookings yet" description="Your travel requests will appear here." href="/packages" label="Explore packages" />}
    </div>
  </>;
}
