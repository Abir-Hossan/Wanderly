import { apiError, listResponse } from "@/features/catalog/http.server";
import { publicSlug, readBookablePackage, readPublishedReviews } from "@/features/catalog/queries.server";

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  const slug = publicSlug.safeParse((await context.params).slug);
  if (!slug.success) return apiError(400, "Invalid package slug.");
  try {
    const trip = await readBookablePackage(slug.data);
    if (!trip) return apiError(404, "Package unavailable.");
    return listResponse(request, (offset, limit) => readPublishedReviews(trip.id, offset, limit));
  } catch {
    return apiError(503, "Reviews temporarily unavailable.");
  }
}
