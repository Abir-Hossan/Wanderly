import "server-only";

import { z } from "zod";

const pagination = z.object({
  page: z.string().regex(/^\d{1,4}$/).transform(Number).pipe(z.number().int().min(1)).optional(),
  limit: z.string().regex(/^\d{1,2}$/).transform(Number).pipe(z.number().int().min(1).max(50)).optional(),
});

export function apiError(status: number, error: string) {
  return Response.json({ error }, { status, headers: { "cache-control": "no-store" } });
}

export async function listResponse(request: Request, read: (offset: number, limit: number) => PromiseLike<unknown[]>) {
  const query = new URL(request.url).searchParams;
  const parsed = pagination.safeParse({ page: query.get("page") ?? undefined, limit: query.get("limit") ?? undefined });
  if (!parsed.success) return apiError(400, "Invalid pagination.");
  const { page = 1, limit = 20 } = parsed.data;
  try {
    const rows = await read((page - 1) * limit, limit + 1);
    return Response.json({ items: rows.slice(0, limit), page, limit, hasMore: rows.length > limit }, {
      headers: { "cache-control": "no-store" },
    });
  } catch {
    return apiError(503, "Catalog temporarily unavailable.");
  }
}
