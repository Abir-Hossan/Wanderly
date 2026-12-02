"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { FormState } from "@/components/shared/action-form";
import { publicSlug } from "@/features/catalog/queries.server";
import { requireCustomer } from "@/lib/auth/customer";
import { allowAction } from "@/lib/server/rate-limit";

import { bookingInput } from "./input";
import { markCancellationRequested, requestBooking } from "./service.server";

export async function createBooking(slug: string, _state: FormState, form: FormData): Promise<FormState> {
  if (!publicSlug.safeParse(slug).success) return { error: "This package is unavailable." };
  const customer = await requireCustomer(`/booking/${slug}`);
  const submission = bookingInput.safeParse({ ...Object.fromEntries(form), guestNames: form.getAll("guestNames") });
  if (!submission.success) return { error: "Check your dates, enter each traveler name, and accept the booking terms." };

  let id: string;
  try {
    if (!await allowAction("booking:create", customer.id, 15, 600)) return { error: "Too many booking attempts. Try again shortly." };
    const result = await requestBooking(customer.id, slug, submission.data);
    if (!result.id) return { error: result.error };
    id = result.id;
  } catch {
    return { error: "We could not save your booking request. Please try again." };
  }

  revalidatePath("/my-bookings");
  redirect(`/booking/confirmation/${id}`);
}

export async function requestCancellation(id: string, _state: FormState, form: FormData): Promise<FormState> {
  if (!z.uuid().safeParse(id).success) return { error: "This booking is unavailable." };
  const customer = await requireCustomer(`/my-bookings/${id}`);
  if (form.get("confirmCancellation") !== "on") return { error: "Confirm that you want to request cancellation." };
  try {
    if (!await allowAction("booking:cancel", customer.id, 12, 600)) return { error: "Too many requests. Try again shortly." };
    if (!await markCancellationRequested(customer.id, id)) {
      return { error: "This booking is no longer eligible for online cancellation. Contact the planning desk if you need help." };
    }
  } catch {
    return { error: "We could not submit the cancellation request. Please try again." };
  }
  revalidatePath("/my-bookings");
  revalidatePath(`/my-bookings/${id}`);
  revalidatePath(`/booking/confirmation/${id}`);
  return { success: "Your cancellation request was received." };
}
