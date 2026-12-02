import { singleParam, type HomeSearchParams } from "@/features/home/trip-search";

export const readFilter = (params: HomeSearchParams, key: string) => singleParam(params[key]).trim().slice(0, 100);
export const matches = (query: string, text: string) =>
  query.toLocaleLowerCase().split(/\s+/).every((term) => text.toLocaleLowerCase().includes(term));

export function filterLimit(raw: string) {
  return /^\d{1,6}$/.test(raw) ? Number(raw) : undefined;
}

export function paginate<T>(items: readonly T[], query: HomeSearchParams, perPage = 6) {
  const pageCount = Math.max(1, Math.ceil(items.length / perPage));
  const page = Math.min(pageCount, Math.max(1, filterLimit(readFilter(query, "page")) ?? 1));
  return { page, pageCount, items: items.slice((page - 1) * perPage, page * perPage) };
}

export function pageHref(path: string, query: HomeSearchParams, page: number) {
  const values = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (key !== "page" && typeof value === "string" && value) values.set(key, value);
  }
  if (page > 1) values.set("page", String(page));
  return values.size ? `${path}?${values}` : path;
}
