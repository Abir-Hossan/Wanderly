import { sql } from "drizzle-orm";
import { boolean, check, date, index, integer, numeric, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

const id = () => uuid("id").defaultRandom().primaryKey();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const slug = () => text("slug").notNull().unique();

export const destinationCategory = pgTable("destination_categories", { id: id(), slug: slug(), name: text("name").notNull() });
export const destination = pgTable("destinations", {
  id: id(),
  slug: slug(),
  title: text("title").notNull(),
  region: text("region").notNull(),
  categoryId: uuid("category_id").notNull().references(() => destinationCategory.id),
  description: text("description").notNull(),
  published: boolean("published").notNull().default(false),
  createdAt: createdAt(),
}, (t) => [index("destinations_region_idx").on(t.published, t.region), index("destinations_category_idx").on(t.categoryId)]);

export const destinationImage = pgTable("destination_images", {
  id: id(), destinationId: uuid("destination_id").notNull().references(() => destination.id, { onDelete: "cascade" }),
  path: text("path").notNull(), alt: text("alt").notNull(), position: integer("position").notNull(),
}, (t) => [unique("destination_images_position_uq").on(t.destinationId, t.position)]);

export const travelPackage = pgTable("packages", {
  id: id(),
  slug: slug(),
  destinationId: uuid("destination_id").notNull().references(() => destination.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  durationDays: integer("duration_days").notNull(),
  // Exact whole minor units. Read decimals as strings at the database boundary.
  rateMinor: numeric("rate_minor", { precision: 12, scale: 0 }).notNull(),
  feeMinor: numeric("fee_minor", { precision: 12, scale: 0 }).notNull().default("0"),
  currency: text("currency").notNull().default("USD"),
  published: boolean("published").notNull().default(false),
  createdAt: createdAt(),
}, (t) => [
  index("packages_destination_idx").on(t.destinationId, t.published),
  index("packages_catalog_idx").on(t.published, t.category, t.rateMinor),
  check("packages_rate_check", sql`${t.rateMinor} >= 0 and ${t.feeMinor} >= 0 and ${t.currency} = 'USD' and ${t.durationDays} between 1 and 60`),
]);

export const packageImage = pgTable("package_images", {
  id: id(), packageId: uuid("package_id").notNull().references(() => travelPackage.id, { onDelete: "cascade" }),
  path: text("path").notNull(), alt: text("alt").notNull(), position: integer("position").notNull(),
}, (t) => [unique("package_images_position_uq").on(t.packageId, t.position)]);

export const itinerary = pgTable("itineraries", {
  id: id(), packageId: uuid("package_id").notNull().references(() => travelPackage.id, { onDelete: "cascade" }),
  day: integer("day").notNull(), title: text("title").notNull(),
}, (t) => [unique("itineraries_day_uq").on(t.packageId, t.day), check("itineraries_day_check", sql`${t.day} > 0`)]);

export const packageInclusion = pgTable("package_inclusions", {
  id: id(), packageId: uuid("package_id").notNull().references(() => travelPackage.id, { onDelete: "cascade" }),
  position: integer("position").notNull(), description: text("description").notNull(),
}, (t) => [unique("package_inclusions_position_uq").on(t.packageId, t.position)]);

export const packageExclusion = pgTable("package_exclusions", {
  id: id(), packageId: uuid("package_id").notNull().references(() => travelPackage.id, { onDelete: "cascade" }),
  position: integer("position").notNull(), description: text("description").notNull(),
}, (t) => [unique("package_exclusions_position_uq").on(t.packageId, t.position)]);

export const packageDeparture = pgTable("package_departures", {
  id: id(), packageId: uuid("package_id").notNull().references(() => travelPackage.id, { onDelete: "cascade" }),
  startsOn: date("starts_on").notNull(),
  capacity: integer("capacity").notNull(), reserved: integer("reserved").notNull().default(0),
  open: boolean("open").notNull().default(true),
}, (t) => [unique("package_departures_date_uq").on(t.packageId, t.startsOn),
  check("package_departures_capacity_check", sql`${t.capacity} >= 0 and ${t.reserved} between 0 and ${t.capacity}`)]);

export const blogCategory = pgTable("blog_categories", { id: id(), slug: slug(), name: text("name").notNull() });
export const blogPost = pgTable("blog_posts", {
  id: id(), slug: slug(), categoryId: uuid("category_id").notNull().references(() => blogCategory.id),
  title: text("title").notNull(), summary: text("summary").notNull(), content: text("content").notNull(),
  imagePath: text("image_path").notNull(), publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: createdAt(),
}, (t) => [index("blog_posts_public_idx").on(t.categoryId, t.publishedAt)]);
