import "server-only";

import { and, asc, desc, eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { booking, bookingStatusHistory, bookingTraveler, customerProfile, wishlist, wishlistItem } from "@/lib/db/schema";

export async function readProfile(userId: string) {
  const [profile] = await getDatabase().select().from(customerProfile).where(eq(customerProfile.userId, userId)).limit(1);
  return profile;
}

export async function readWishlist(userId: string) {
  return getDatabase().select({ packageSlug: wishlistItem.packageSlug }).from(wishlistItem)
    .innerJoin(wishlist, and(eq(wishlistItem.wishlistId, wishlist.id), eq(wishlistItem.userId, wishlist.userId)))
    .where(eq(wishlist.userId, userId)).orderBy(desc(wishlistItem.createdAt));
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
  const db = getDatabase();
  const [row] = await db.select().from(booking).where(and(eq(booking.id, id), eq(booking.userId, userId))).limit(1);
  if (!row) return undefined;
  const [party, history] = await Promise.all([
    db.select({ position: bookingTraveler.position, name: bookingTraveler.name }).from(bookingTraveler)
      .where(eq(bookingTraveler.bookingId, row.id)).orderBy(asc(bookingTraveler.position)),
    db.select({ id: bookingStatusHistory.id, status: bookingStatusHistory.status, createdAt: bookingStatusHistory.createdAt })
      .from(bookingStatusHistory).where(eq(bookingStatusHistory.bookingId, row.id))
      .orderBy(asc(bookingStatusHistory.createdAt), asc(bookingStatusHistory.id)),
  ]);
  return { ...row, party, history };
}

export type BookingDetails = NonNullable<Awaited<ReturnType<typeof readBooking>>>;
