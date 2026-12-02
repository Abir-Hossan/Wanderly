import { apiError } from "@/features/catalog/http.server";
import { publicSlug, readBookablePackage, readOpenDepartures } from "@/features/catalog/queries.server";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const slug = publicSlug.safeParse((await context.params).slug);
  if (!slug.success) return apiError(400, "Invalid package slug.");
  try {
    const trip = await readBookablePackage(slug.data);
    if (!trip) return apiError(404, "Package unavailable.");
    const departures = await readOpenDepartures(trip.id);
    return Response.json({ departures }, { headers: { "cache-control": "no-store" } });
  } catch {
    return apiError(503, "Availability temporarily unavailable.");
  }
}
