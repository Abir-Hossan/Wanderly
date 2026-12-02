import { listResponse } from "@/features/catalog/http.server";
import { readPublishedDestinations } from "@/features/catalog/queries.server";

export function GET(request: Request) {
  return listResponse(request, readPublishedDestinations);
}
