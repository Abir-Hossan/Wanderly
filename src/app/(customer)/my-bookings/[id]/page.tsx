import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";

import { BookingRecord } from "@/components/booking/booking-record";
import { SandboxPayment } from "@/components/booking/sandbox-payment";
import { CustomerNav } from "@/components/customer/customer-nav";
import { ActionForm } from "@/components/shared/action-form";
import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { requestCancellation } from "@/features/booking/actions";
import { canRequestCancellation } from "@/features/booking/quote";
import { readBooking } from "@/features/customer/queries";
import { requireCustomer } from "@/lib/auth/customer";

export const metadata = { title: "Booking Details", description: "Review the details and status of a booking request." };

export default async function MyBookingPage({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const customer = await requireCustomer(`/my-bookings/${id}`);
  const row = await readBooking(customer.id, id);
  if (!row) notFound();

  return <>
    <PageIntro current="Booking Details" ancestors={[{ label: "My Bookings", href: "/my-bookings" }]} title="Booking Details" />
    <div className="page-container pb-16">
      <CustomerNav current="/my-bookings" />
      <BookingRecord row={row} />
      <SandboxPayment userId={customer.id} bookingId={row.id} status={row.status} departure={row.departure} />
      <div className="mt-6">
        <DetailBlock title="Cancellation">
          {canRequestCancellation(row.status, row.departure) ? <>
            <p className="mb-4">You can request cancellation online more than 30 days before departure. The planning desk reviews each request.</p>
            <ActionForm action={requestCancellation.bind(null, id)} submit="Request Cancellation">
              <label className="flex items-start gap-2"><input type="checkbox" name="confirmCancellation" required className="mt-1" />I want to request cancellation for this journey.</label>
            </ActionForm>
          </> : <p>{row.status === "cancellation_requested" ? "Your cancellation request is awaiting review." :
            <>Online cancellation is unavailable for this booking. <Link href="/contact" className="text-primary underline">Contact the planning desk</Link> if you need help.</>}</p>}
        </DetailBlock>
      </div>
    </div>
  </>;
}
