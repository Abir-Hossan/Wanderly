import { sql } from "drizzle-orm";
import { boolean, check, date, foreignKey, index, integer, pgTable, primaryKey, text, timestamp, unique, uniqueIndex, uuid } from "drizzle-orm/pg-core";

import { travelPackage, packageDeparture } from "./catalog-schema";
import { user } from "./identity-schema";

export const customerProfile = pgTable("customer_profile", {
  userId: text("user_id").primaryKey().references(() => user.id, { onDelete: "cascade" }),
  phone: text("phone").notNull().default(""),
  country: text("country").notNull().default(""),
  travelUpdates: boolean("travel_updates").notNull().default(false),
});

export const wishlist = pgTable("wishlists", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().unique().references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [unique("wishlists_id_user_uq").on(t.id, t.userId)]);

export const wishlistItem = pgTable("wishlist_item", {
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  wishlistId: uuid("wishlist_id").notNull(),
  packageSlug: text("package_slug").notNull().references(() => travelPackage.slug),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  primaryKey({ columns: [t.userId, t.packageSlug] }),
  foreignKey({ name: "wishlist_item_owner_fk", columns: [t.wishlistId, t.userId], foreignColumns: [wishlist.id, wishlist.userId] }).onDelete("cascade"),
  index("wishlist_item_list_idx").on(t.wishlistId, t.createdAt),
]);

export const booking = pgTable("booking", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().references(() => user.id),
  requestKey: uuid("request_key").notNull(),
  reference: uuid("reference").notNull().defaultRandom().unique(),
  packageId: uuid("package_id").references(() => travelPackage.id),
  departureId: uuid("departure_id").references(() => packageDeparture.id),
  requestFingerprint: text("request_fingerprint"),
  packageSlug: text("package_slug").notNull(),
  packageTitle: text("package_title").notNull(),
  departure: date("departure").notNull(),
  returnDate: date("return_date").notNull(),
  travelers: integer("travelers").notNull(),
  leadName: text("lead_name").notNull(),
  leadEmail: text("lead_email").notNull(),
  phone: text("phone").notNull(),
  notes: text("notes").notNull().default(""),
  basePrice: integer("base_price").notNull(),
  fees: integer("fees").notNull(),
  total: integer("total").notNull(),
  currency: text("currency").notNull().default("USD"),
  status: text("status", { enum: ["requested", "confirmed", "cancellation_requested", "cancelled"] }).notNull().default("requested"),
  termsVersion: text("terms_version").notNull(),
  cancellationRequestedAt: timestamp("cancellation_requested_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex("booking_user_request_idx").on(table.userId, table.requestKey),
  index("booking_user_created_idx").on(table.userId, table.createdAt),
  index("booking_departure_idx").on(table.departureId),
  check("booking_counts_check", sql`${table.travelers} between 1 and 4 and ${table.returnDate} >= ${table.departure}`),
  check("booking_totals_check", sql`${table.basePrice} >= 0 and ${table.fees} >= 0 and ${table.total} = ${table.basePrice} + ${table.fees}`),
  check("booking_status_check", sql`${table.status} in ('requested', 'confirmed', 'cancellation_requested', 'cancelled')`),
]);

export const bookingTraveler = pgTable("booking_travelers", {
  id: uuid("id").defaultRandom().primaryKey(),
  bookingId: uuid("booking_id").notNull().references(() => booking.id, { onDelete: "cascade" }),
  position: integer("position").notNull(),
  name: text("name").notNull(),
}, (t) => [unique("booking_travelers_position_uq").on(t.bookingId, t.position),
  check("booking_travelers_position_check", sql`${t.position} between 1 and 4`)]);

export const bookingStatusHistory = pgTable("booking_status_history", {
  id: uuid("id").defaultRandom().primaryKey(),
  bookingId: uuid("booking_id").notNull().references(() => booking.id, { onDelete: "cascade" }),
  status: text("status", { enum: ["requested", "confirmed", "cancellation_requested", "cancelled"] }).notNull(),
  actorUserId: text("actor_user_id").references(() => user.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [index("booking_history_order_idx").on(t.bookingId, t.createdAt),
  check("booking_history_status_check", sql`${t.status} in ('requested', 'confirmed', 'cancellation_requested', 'cancelled')`)]);

export const review = pgTable("reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  packageId: uuid("package_id").notNull().references(() => travelPackage.id),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(),
  body: text("body").notNull(),
  published: boolean("published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [unique("reviews_package_user_uq").on(t.packageId, t.userId),
  index("reviews_public_idx").on(t.packageId, t.published, t.createdAt),
  check("reviews_rating_check", sql`${t.rating} between 1 and 5`)]);

export const actionRateLimit = pgTable("action_rate_limits", {
  key: text("key").primaryKey(),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
  count: integer("count").notNull(),
}, (t) => [index("action_rate_limits_window_idx").on(t.windowStart)]);
