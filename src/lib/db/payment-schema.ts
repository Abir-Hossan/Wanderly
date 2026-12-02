import { sql } from "drizzle-orm";
import { check, index, numeric, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { booking } from "./customer-schema";

const id = () => uuid("id").defaultRandom().primaryKey();
const amount = () => numeric("amount_minor", { precision: 12, scale: 0 }).notNull();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const payment = pgTable("payments", {
  id: id(), bookingId: uuid("booking_id").notNull().references(() => booking.id),
  provider: text("provider").notNull(),
  mode: text("mode", { enum: ["sandbox", "live"] }).notNull(),
  providerRef: text("provider_ref").notNull(),
  amountMinor: amount(), currency: text("currency").notNull(),
  status: text("status", { enum: ["pending", "sandbox_succeeded", "succeeded", "failed"] }).notNull().default("pending"),
  createdAt: createdAt(), verifiedAt: timestamp("verified_at", { withTimezone: true }),
}, (t) => [
  unique("payments_booking_mode_uq").on(t.bookingId, t.mode), unique("payments_provider_ref_uq").on(t.provider, t.providerRef),
  check("payments_amount_check", sql`${t.amountMinor} >= 0`),
  check("payments_mode_status_check", sql`(${t.mode} = 'sandbox' and ${t.status} in ('pending', 'sandbox_succeeded', 'failed')) or (${t.mode} = 'live' and ${t.status} in ('pending', 'succeeded', 'failed'))`),
  check("payments_verified_check", sql`${t.status} not in ('succeeded', 'sandbox_succeeded') or ${t.verifiedAt} is not null`),
]);

export const paymentTransaction = pgTable("payment_transactions", {
  id: id(), paymentId: uuid("payment_id").notNull().references(() => payment.id),
  providerEvent: text("provider_event").notNull(), kind: text("kind").notNull(),
  amountMinor: amount(), createdAt: createdAt(),
}, (t) => [unique("payment_transactions_event_uq").on(t.paymentId, t.providerEvent),
  check("payment_transactions_amount_check", sql`${t.amountMinor} >= 0`)]);

export const refund = pgTable("refunds", {
  id: id(), paymentId: uuid("payment_id").notNull().references(() => payment.id),
  providerRef: text("provider_ref"),
  amountMinor: amount(), status: text("status", { enum: ["requested", "pending", "succeeded", "failed"] }).notNull().default("requested"),
  createdAt: createdAt(),
}, (t) => [index("refunds_payment_idx").on(t.paymentId), unique("refunds_provider_ref_uq").on(t.paymentId, t.providerRef),
  check("refunds_amount_check", sql`${t.amountMinor} > 0 and ${t.status} in ('requested', 'pending', 'succeeded', 'failed')`)]);
