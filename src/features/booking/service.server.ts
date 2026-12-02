import "server-only";

import { createHash } from "node:crypto";
import { and, eq, gt, inArray, sql } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { booking, bookingStatusHistory, bookingTraveler, destination, packageDeparture, travelPackage } from "@/lib/db/schema";

import type { BookingInput } from "./input";
import { BOOKING_TERMS_VERSION, cancellationCutoff, quoteFor, todayUtc, tripEnd } from "./quote";

const maximumStoredTotal = 2_147_483_647;

export async function requestBooking(userId: string, slug: string, input: BookingInput) {
  const { requestKey, departure, travelers, leadName, leadEmail, phone, notes, guestNames, quotedTotal } = input;
  const fingerprint = createHash("sha256")
    .update(JSON.stringify([slug, departure, travelers, leadName, leadEmail, phone, notes, guestNames]))
    .digest("hex");

  return getDatabase().transaction(async (tx) => {
    // Serialize this owner's request key before checking a replay or reserving seats.
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${JSON.stringify([userId, requestKey])}::text, 0))`);
    const [previous] = await tx.select({
      id: booking.id, fingerprint: booking.requestFingerprint, slug: booking.packageSlug, departure: booking.departure,
      travelers: booking.travelers, leadName: booking.leadName, leadEmail: booking.leadEmail, phone: booking.phone, notes: booking.notes,
    }).from(booking).where(and(eq(booking.userId, userId), eq(booking.requestKey, requestKey))).limit(1);

    if (previous) {
      const matches = previous.fingerprint ? previous.fingerprint === fingerprint :
        previous.slug === slug && previous.departure === departure && previous.travelers === travelers
        && previous.leadName === leadName && previous.leadEmail === leadEmail && previous.phone === phone && previous.notes === notes;
      return matches ? { id: previous.id } : { error: "This booking form was already used. Reopen it to start a new request." };
    }

    if (departure < todayUtc() || departure > "2099-12-31") return { error: "Choose a current or future departure date." };

    const [trip] = await tx.select({
      id: travelPackage.id, title: travelPackage.title, days: travelPackage.durationDays, price: travelPackage.rateMinor,
      fee: travelPackage.feeMinor, currency: travelPackage.currency,
    }).from(travelPackage).innerJoin(destination, eq(destination.id, travelPackage.destinationId))
      .where(and(eq(travelPackage.slug, slug), eq(travelPackage.published, true), eq(destination.published, true)))
      .limit(1).for("share");
    if (!trip) return { error: "This package is currently unavailable." };

    const amounts = quoteFor(Number(trip.price), Number(trip.fee), travelers);
    if (!Number.isSafeInteger(amounts.total) || amounts.total > maximumStoredTotal) {
      return { error: "Pricing is unavailable for this package." };
    }
    if (quotedTotal !== amounts.total) return { error: "The rate changed. Reload this page and review the updated price." };

    const [slot] = await tx.update(packageDeparture)
      .set({ reserved: sql`${packageDeparture.reserved} + ${travelers}` })
      .where(and(eq(packageDeparture.packageId, trip.id), eq(packageDeparture.startsOn, departure),
        eq(packageDeparture.open, true), sql`${packageDeparture.reserved} + ${travelers} <= ${packageDeparture.capacity}`))
      .returning({ id: packageDeparture.id });
    if (!slot) return { error: "That departure does not have enough seats. Choose another date." };

    const [created] = await tx.insert(booking).values({
      userId, requestKey, requestFingerprint: fingerprint, packageId: trip.id, departureId: slot.id,
      packageSlug: slug, packageTitle: trip.title, departure, returnDate: tripEnd(departure, trip.days),
      travelers, leadName, leadEmail, phone, notes, ...amounts, currency: trip.currency, termsVersion: BOOKING_TERMS_VERSION,
    }).returning({ id: booking.id });
    if (!created) throw new Error("Booking insert did not return an id.");
    await tx.insert(bookingTraveler).values([leadName, ...guestNames].map((name, index) => ({
      bookingId: created.id, position: index + 1, name,
    })));
    await tx.insert(bookingStatusHistory).values({ bookingId: created.id, status: "requested", actorUserId: userId });
    return { id: created.id };
  });
}

export async function markCancellationRequested(userId: string, id: string) {
  return getDatabase().transaction(async (tx) => {
    const [updated] = await tx.update(booking)
      .set({ status: "cancellation_requested", cancellationRequestedAt: new Date() })
      .where(and(eq(booking.id, id), eq(booking.userId, userId),
        inArray(booking.status, ["requested", "confirmed"]), gt(booking.departure, cancellationCutoff())))
      .returning({ id: booking.id });
    if (!updated) return false;
    await tx.insert(bookingStatusHistory).values({ bookingId: updated.id, status: "cancellation_requested", actorUserId: userId });
    return true;
  });
}
