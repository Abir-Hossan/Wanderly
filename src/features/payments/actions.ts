"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { FormState } from "@/components/shared/action-form";
import { requireCustomer } from "@/lib/auth/customer";
import { allowAction } from "@/lib/server/rate-limit";
import { sandboxPaymentsEnabled } from "./provider.server";
import { runSandboxPayment } from "./service.server";

export async function simulatePayment(bookingId: string, _state: FormState, form: FormData): Promise<FormState> {
  if (!sandboxPaymentsEnabled() || !z.uuid().safeParse(bookingId).success || form.get("confirmSandbox") !== "on") {
    return { error: "Confirm that this is a sandbox simulation." };
  }
  const customer = await requireCustomer(`/my-bookings/${bookingId}`);
  try {
    if (!await allowAction("payment:sandbox", customer.id, 10, 600)) return { error: "Too many attempts. Try again shortly." };
    if (!await runSandboxPayment(customer.id, bookingId)) return { error: "This booking is unavailable for sandbox simulation." };
  } catch {
    return { error: "The sandbox simulation could not be recorded." };
  }
  revalidatePath(`/my-bookings/${bookingId}`);
  revalidatePath(`/booking/confirmation/${bookingId}`);
  return { success: "Sandbox simulation recorded. No money was collected." };
}
