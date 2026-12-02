import type { InferSelectModel } from "drizzle-orm";
import { DetailBlock } from "@/components/shared/page-frame";
import { Badge } from "@/components/ui/badge";
import { money } from "@/features/booking/quote";
import type { BookingDetails } from "@/features/customer/queries";
import type { booking } from "@/lib/db/schema";

type Booking = InferSelectModel<typeof booking>;

const labels: Record<Booking["status"], string> = {
  requested: "Request received",
  confirmed: "Confirmed",
  cancellation_requested: "Cancellation requested",
  cancelled: "Cancelled",
};

export function BookingStatus({ status }: Readonly<{ status: Booking["status"] }>) {
  return <Badge variant={status === "cancelled" ? "outline" : "default"}>{labels[status]}</Badge>;
}

export function BookingRecord({ row }: Readonly<{ row: BookingDetails }>) {
  return <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
    <DetailBlock title={row.packageTitle}>
      <BookingStatus status={row.status} />
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <div><dt className="font-bold">Booking reference</dt><dd className="break-all">{row.reference}</dd></div>
        <div><dt className="font-bold">Travel dates</dt><dd>{row.departure} to {row.returnDate}</dd></div>
        <div><dt className="font-bold">Travelers</dt><dd>{row.travelers}</dd></div>
        <div><dt className="font-bold">Lead traveler</dt><dd>{row.leadName}</dd></div>
        <div><dt className="font-bold">Email</dt><dd className="break-all">{row.leadEmail}</dd></div>
        <div><dt className="font-bold">Phone</dt><dd>{row.phone}</dd></div>
        {row.notes && <div className="sm:col-span-2"><dt className="font-bold">Rooming notes</dt><dd>{row.notes}</dd></div>}
      </dl>
      {row.party.length > 1 && <section className="mt-5">
        <h3 className="font-sans font-bold">Traveler names</h3>
        <ol className="list-decimal ps-5">{row.party.map((person) => <li key={person.position}>{person.name}</li>)}</ol>
      </section>}
      {row.history.length > 0 && <section className="mt-5">
        <h3 className="font-sans font-bold">Status history</h3>
        <ol className="mt-2 space-y-2">{row.history.map((entry) => <li key={entry.id} className="flex items-center gap-3">
          <BookingStatus status={entry.status} />
          <time dateTime={entry.createdAt.toISOString()}>{entry.createdAt.toISOString().slice(0, 10)}</time>
        </li>)}</ol>
      </section>}
    </DetailBlock>
    <DetailBlock title="Price summary">
      <dl className="grid gap-2">
        <div className="flex justify-between"><dt>Base fare</dt><dd>{money(row.basePrice)}</dd></div>
        <div className="flex justify-between"><dt>Sample fees</dt><dd>{money(row.fees)}</dd></div>
        <div className="flex justify-between border-t border-border pt-3 font-bold text-foreground"><dt>Sample total ({row.currency})</dt><dd>{money(row.total)}</dd></div>
      </dl>
      <p className="mt-4">No payment was collected.</p>
    </DetailBlock>
  </div>;
}
