import { packages } from "@/config/catalog";
import { parseTripSearch, type HomeSearchParams } from "@/features/home/trip-search";
import { filterLimit, matches, readFilter } from "./filters";

export const packageRegions = new Map([
  ["Asia", ["japan", "bali", "thailand"]],
  ["Europe", ["switzerland", "iceland"]],
  ["Islands", ["maldives", "bali", "thailand"]],
]);

export function packageResults(query: HomeSearchParams) {
  const search = parseTripSearch(query);
  const category = readFilter(query, "category");
  const sort = readFilter(query, "sort");
  const destination = readFilter(query, "destination");
  const price = readFilter(query, "maxPrice");
  const duration = readFilter(query, "maxDays");
  const region = readFilter(query, "region");
  const priceLimit = filterLimit(price);
  const dayLimit = filterLimit(duration);

  const results = search.invalidRange ? [] : packages.filter((item) =>
    matches(search.destination, `${item.title} ${item.location}`)
    && (!destination || item.destination === destination)
    && (!region || packageRegions.get(region)?.includes(item.destination))
    && (!category || item.category === category)
    && (priceLimit === undefined || item.price <= priceLimit * 100)
    && (dayLimit === undefined || item.days <= dayLimit)
    && (search.windowDays === undefined || item.days <= search.windowDays));
  if (sort === "price") results.sort((a, b) => a.price - b.price);
  if (sort === "duration") results.sort((a, b) => a.days - b.days);
  if (sort === "name") results.sort((a, b) => a.title.localeCompare(b.title));

  return { search, category, sort, destination, price, duration, region, results };
}
