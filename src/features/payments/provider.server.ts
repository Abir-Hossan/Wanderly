import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { getServerEnvironment } from "@/config/env.server";
import { allowSandboxPayments } from "@/config/site";

export type PaymentOrder = { bookingId: string; amountMinor: number; currency: string };
type Verification = { eventId: string; amountMinor: number; currency: string };

export interface PaymentProvider {
  readonly name: string;
  readonly mode: "sandbox" | "live";
  createSession(order: PaymentOrder): Promise<{ reference: string }>;
  verifySession(order: PaymentOrder, reference: string): Promise<Verification | null>;
}

export function sandboxPaymentsEnabled() {
  return allowSandboxPayments();
}

function signature(order: PaymentOrder, purpose: "reference" | "event") {
  return createHmac("sha256", getServerEnvironment().BETTER_AUTH_SECRET)
    .update(JSON.stringify(["wanderly-sandbox-v1", purpose, order.bookingId, order.amountMinor, order.currency]))
    .digest("hex");
}

export const sandboxProvider: PaymentProvider & { readonly mode: "sandbox" } = {
  name: "wanderly-sandbox",
  mode: "sandbox",
  async createSession(order) {
    return { reference: signature(order, "reference") };
  },
  async verifySession(order, reference) {
    if (!/^[a-f0-9]{64}$/.test(reference)) return null;
    const expected = signature(order, "reference");
    if (!timingSafeEqual(Buffer.from(reference, "hex"), Buffer.from(expected, "hex"))) return null;
    return { eventId: signature(order, "event"), amountMinor: order.amountMinor, currency: order.currency };
  },
};
