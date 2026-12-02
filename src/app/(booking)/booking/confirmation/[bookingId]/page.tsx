import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";

import { BookingRecord } from "@/components/booking/booking-record";
import { SandboxPayment } from "@/components/booking/sandbox-payment";
import { PageIntro } from "@/components/shared/page-frame";
import { Button } from "@/components/ui/button";
import { readBooking } from "@/features/customer/queries";
import { requireCustomer } from "@/lib/auth/customer";

export const metadata = { title: "Booking Confirmation", description: "Review the record of your Wanderly booking request." };

export default async function ConfirmationPage({ params }: Readonly<{ params: Promise<{ bookingId: string }> }>) {
  const { bookingId } = await params;
  if (!z.uuid().safeParse(bookingId).success) notFound();
  const customer = await requireCustomer(`/booking/confirmation/${bookingId}`);
  const row = await readBooking(customer.id, bookingId);
  if (!row) notFound();

  return <>
    <PageIntro current="Booking Confirmation" title={row.status === "requested" ? "Booking Request Received" : "Booking Confirmation"}
      description="Your request has been recorded. Check the status below or in My Bookings." />
    <div className="page-container pb-16">
      <BookingRecord row={row} />
      <SandboxPayment userId={customer.id} bookingId={row.id} status={row.status} departure={row.departure} />
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild><Link href={`/my-bookings/${row.id}`}>View booking details</Link></Button>
        <Button asChild variant="outline"><Link href="/packages">Keep exploring</Link></Button>
      </div>
    </div>
  </>;
}
