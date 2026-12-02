import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export * from "./identity-schema";
export * from "./catalog-schema";
export * from "./customer-schema";
export * from "./payment-schema";

export const newsletterSubscription = pgTable("newsletter_subscription", {
  email: text("email").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contactMessage = pgTable("contact_message", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
