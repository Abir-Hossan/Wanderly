import { listResponse } from "@/features/catalog/http.server";
import { readPublishedPackages } from "@/features/catalog/queries.server";

export function GET(request: Request) {
  return listResponse(request, readPublishedPackages);
}
