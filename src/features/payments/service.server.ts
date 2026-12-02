import "server-only";

import { and, eq } from "drizzle-orm";
import { todayUtc } from "@/features/booking/quote";
import { getDatabase } from "@/lib/db";
import { booking, payment, paymentTransaction } from "@/lib/db/schema";
import { sandboxPaymentsEnabled, sandboxProvider } from "./provider.server";

export async function readSandboxPayment(userId: string, bookingId: string) {
  const [record] = await getDatabase().select({ status: payment.status }).from(payment)
    .innerJoin(booking, eq(payment.bookingId, booking.id))
    .where(and(eq(booking.id, bookingId), eq(booking.userId, userId), eq(payment.mode, "sandbox"))).limit(1);
  return record;
}

export async function runSandboxPayment(userId: string, bookingId: string) {
  if (!sandboxPaymentsEnabled()) return false;
  const provider = sandboxProvider;

  return getDatabase().transaction(async (tx) => {
    const [row] = await tx.select({
      id: booking.id, total: booking.total, currency: booking.currency, status: booking.status, departure: booking.departure,
    }).from(booking).where(and(eq(booking.id, bookingId), eq(booking.userId, userId))).limit(1).for("update");
    if (!row || !["requested", "confirmed"].includes(row.status) || row.departure < todayUtc()) return false;

    const [previous] = await tx.select().from(payment)
      .where(and(eq(payment.bookingId, row.id), eq(payment.mode, provider.mode))).limit(1);
    if (previous?.status === "sandbox_succeeded") return true;

    const order = { bookingId: row.id, amountMinor: row.total, currency: row.currency };
    const session = previous ? { reference: previous.providerRef } : await provider.createSession(order);
    const result = await provider.verifySession(order, session.reference);
    if (!result || result.amountMinor !== order.amountMinor || result.currency !== order.currency) return false;

    let paymentId = previous?.id;
    if (previous) {
      if (previous.provider !== provider.name || previous.amountMinor !== String(order.amountMinor) || previous.currency !== order.currency) {
        return false;
      }
      await tx.update(payment).set({ status: "sandbox_succeeded", verifiedAt: new Date() }).where(eq(payment.id, previous.id));
    } else {
      const [created] = await tx.insert(payment).values({
        bookingId: row.id, provider: provider.name, mode: provider.mode, providerRef: session.reference,
        amountMinor: String(order.amountMinor), currency: order.currency, status: "sandbox_succeeded", verifiedAt: new Date(),
      }).returning({ id: payment.id });
      paymentId = created?.id;
    }
    if (!paymentId) throw new Error("Sandbox payment record unavailable.");

    await tx.insert(paymentTransaction).values({
      paymentId, providerEvent: result.eventId, kind: "sandbox_verification", amountMinor: String(result.amountMinor),
    }).onConflictDoNothing({ target: [paymentTransaction.paymentId, paymentTransaction.providerEvent] });
    return true;
  });
}
