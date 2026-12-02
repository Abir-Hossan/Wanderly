"use server";

import { and, eq, gt, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { FormState } from "@/components/shared/action-form";
import { getPackage } from "@/config/catalog";
import { requireCustomer } from "@/lib/auth/customer";
import { getDatabase } from "@/lib/db";
import { booking } from "@/lib/db/schema";
import { emailAddress } from "@/lib/validations/email";
import { BOOKING_TERMS_VERSION, cancellationCutoff, quoteFor, todayUtc, tripEnd } from "./quote";

const bookingInput = z.object({
  requestKey: z.uuid(),
  departure: z.iso.date(),
  travelers: z.enum(["1","2","3","4"]).transform(Number),
  quotedTotal: z.string().regex(/^\d{1,9}$/).transform(Number),
  leadName: z.string().trim().min(2).max(100),
  leadEmail: emailAddress,
  phone: z.string().trim().min(7).max(30).regex(/^[0-9+().\s-]+$/),
  notes: z.string().trim().max(600),
  terms: z.literal("on"),
});

export async function createBooking(slug: string, _state: FormState, form: FormData): Promise<FormState> {
  const customer = await requireCustomer(`/booking/${slug}`);
  const trip = getPackage(slug);
  const submission = bookingInput.safeParse(Object.fromEntries(form));
  if (!trip || !submission.success) return { error: "Check the dates, traveler details and terms before submitting." };
  const { requestKey, departure, travelers, leadName, leadEmail, phone, notes } = submission.data;
  if (departure < todayUtc() || departure > "2099-12-31") return { error: "Choose a current or future departure date." };
  const returnDate = tripEnd(departure, trip.days);
  const amounts = quoteFor(trip.price, trip.fee, travelers);
  if (submission.data.quotedTotal !== amounts.total) return { error: "The sample rate changed. Reload this page and review the updated price." };
  let id: string | undefined;
  try {
    const db = getDatabase();
    const [inserted] = await db.insert(booking).values({
      requestKey, userId: customer.id, packageSlug: trip.id, packageTitle: trip.title,
      departure, returnDate, travelers, leadName, leadEmail, phone, notes,
      ...amounts, termsVersion: BOOKING_TERMS_VERSION,
    }).onConflictDoNothing({ target: [booking.userId, booking.requestKey] }).returning({ id: booking.id });
    if (inserted) {
      id = inserted.id;
    } else {
      const [previous] = await db.select({
        id: booking.id, packageSlug: booking.packageSlug, departure: booking.departure, travelers: booking.travelers,
      }).from(booking).where(and(eq(booking.userId, customer.id), eq(booking.requestKey, requestKey))).limit(1);
      if (!previous || previous.packageSlug !== trip.id || previous.departure !== departure || previous.travelers !== travelers) {
        return { error: "This booking form was already used. Reopen it to start a new request." };
      }
      id = previous.id;
    }
  } catch {
    return { error: "We could not save your booking request. Please try again." };
  }
  if (!id) return { error: "Booking confirmation is unavailable. Check My Bookings before trying again." };
  revalidatePath("/my-bookings");
  redirect(`/booking/confirmation/${id}`);
}

export async function requestCancellation(id: string, _state: FormState, form: FormData): Promise<FormState> {
  if (!z.uuid().safeParse(id).success) return { error: "This booking is unavailable." };
  const customer = await requireCustomer(`/my-bookings/${id}`);
  if (form.get("confirmCancellation") !== "on") return { error: "Confirm that you want to request cancellation." };
  try {
    const [updated] = await getDatabase().update(booking)
      .set({ status: "cancellation_requested", cancellationRequestedAt: new Date() })
      .where(and(eq(booking.id, id), eq(booking.userId, customer.id),
        inArray(booking.status, ["requested", "confirmed"]), gt(booking.departure, cancellationCutoff())))
      .returning({ id: booking.id });
    if (!updated) return { error: "This booking is no longer eligible for online cancellation. Contact the planning desk if you need help." };
  } catch {
    return { error: "We could not submit the cancellation request. Please try again." };
  }
  revalidatePath("/my-bookings");
  revalidatePath(`/my-bookings/${id}`);
  revalidatePath(`/booking/confirmation/${id}`);
  return { success: "Your cancellation request was received." };
}
