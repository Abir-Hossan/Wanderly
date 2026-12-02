import "server-only";

import { and, desc, eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { booking, customerProfile, wishlistItem } from "@/lib/db/schema";

export async function readProfile(userId: string) {
  const [profile] = await getDatabase().select().from(customerProfile).where(eq(customerProfile.userId, userId)).limit(1);
  return profile;
}

export async function readWishlist(userId: string) {
  return getDatabase().select().from(wishlistItem).where(eq(wishlistItem.userId, userId)).orderBy(desc(wishlistItem.createdAt));
}

export async function isWishlisted(userId: string, slug: string) {
  const [row] = await getDatabase().select({ slug: wishlistItem.packageSlug }).from(wishlistItem)
    .where(and(eq(wishlistItem.userId, userId), eq(wishlistItem.packageSlug, slug))).limit(1);
  return Boolean(row);
}

export async function readBookings(userId: string) {
  return getDatabase().select().from(booking).where(eq(booking.userId, userId)).orderBy(desc(booking.createdAt));
}

export async function readBooking(userId: string, id: string) {
  const [row] = await getDatabase().select().from(booking).where(and(eq(booking.id, id), eq(booking.userId, userId))).limit(1);
  return row;
}
