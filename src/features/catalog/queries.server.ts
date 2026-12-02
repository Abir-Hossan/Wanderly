import "server-only";

import { and, asc, desc, eq, gt, gte, lte, sql } from "drizzle-orm";
import { z } from "zod";
import { todayUtc } from "@/features/booking/quote";
import { getDatabase } from "@/lib/db";
import { blogCategory, blogPost, destination, destinationCategory, packageDeparture, review, travelPackage } from "@/lib/db/schema";

export const publicSlug = z.string().min(1).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const packageProjection = {
  id: travelPackage.id, slug: travelPackage.slug, title: travelPackage.title, description: travelPackage.description,
  days: travelPackage.durationDays, price: travelPackage.rateMinor, fee: travelPackage.feeMinor,
  currency: travelPackage.currency, category: travelPackage.category, destination: destination.slug,
};

export function readPublishedDestinations(offset: number, limit: number) {
  return getDatabase().select({
    slug: destination.slug, title: destination.title, region: destination.region, description: destination.description, category: destinationCategory.name,
  }).from(destination).innerJoin(destinationCategory, eq(destination.categoryId, destinationCategory.id))
    .where(eq(destination.published, true)).orderBy(asc(destination.slug)).offset(offset).limit(limit);
}

export function readPublishedPackages(offset: number, limit: number) {
  return getDatabase().select(packageProjection).from(travelPackage)
    .innerJoin(destination, eq(destination.id, travelPackage.destinationId))
    .where(and(eq(travelPackage.published, true), eq(destination.published, true)))
    .orderBy(asc(travelPackage.slug)).offset(offset).limit(limit);
}

export async function readBookablePackage(slug: string) {
  const [trip] = await getDatabase().select(packageProjection).from(travelPackage)
    .innerJoin(destination, eq(destination.id, travelPackage.destinationId))
    .where(and(eq(travelPackage.slug, slug), eq(travelPackage.published, true), eq(destination.published, true))).limit(1);
  return trip;
}

export function readOpenDepartures(packageId: string) {
  return getDatabase().select({
    startsOn: packageDeparture.startsOn,
    available: sql<number>`${packageDeparture.capacity} - ${packageDeparture.reserved}`,
  }).from(packageDeparture)
    .where(and(eq(packageDeparture.packageId, packageId), eq(packageDeparture.open, true),
      gte(packageDeparture.startsOn, todayUtc()), gt(packageDeparture.capacity, packageDeparture.reserved)))
    .orderBy(asc(packageDeparture.startsOn)).limit(100);
}

export function readPublishedReviews(packageId: string, offset: number, limit: number) {
  return getDatabase().select({ rating: review.rating, body: review.body, createdAt: review.createdAt }).from(review)
    .where(and(eq(review.packageId, packageId), eq(review.published, true)))
    .orderBy(desc(review.createdAt), desc(review.id)).offset(offset).limit(limit);
}

export function readPublishedBlogPosts(offset: number, limit: number) {
  return getDatabase().select({
    slug: blogPost.slug, title: blogPost.title, category: blogCategory.name,
    summary: blogPost.summary, imagePath: blogPost.imagePath, publishedAt: blogPost.publishedAt,
  }).from(blogPost).innerJoin(blogCategory, eq(blogPost.categoryId, blogCategory.id))
    .where(lte(blogPost.publishedAt, new Date())).orderBy(desc(blogPost.publishedAt), asc(blogPost.slug)).offset(offset).limit(limit);
}
