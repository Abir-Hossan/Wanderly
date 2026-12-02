import { describe, expect, test } from "vitest";
import { pageHref, paginate } from "./filters";
import { packageResults } from "./package-results";

describe("package catalog query", () => {
  test("combines region, price, duration and sorting", () => {
    const query = { region: "Asia", maxPrice: "3000", maxDays: "9", sort: "price" };
    expect(packageResults(query).results.map((trip) => trip.id)).toEqual(["andaman-chiang-mai", "ubud-coastal-reefs"]);
  });

  test("combines destination text and the inclusive travel window", () => {
    const query = { q: "Japan", departureFrom: "2028-01-01", returnBy: "2028-01-10" };
    expect(packageResults(query).results.map((trip) => trip.id)).toEqual(["kyoto-naoshima"]);
    expect(packageResults({ ...query, returnBy: "2027-12-31" }).results).toHaveLength(0);
  });

  test("preserves the current search and sort on pagination", () => {
    const query = { sort: "price", page: "2" };
    const result = paginate(packageResults(query).results, query, 4);
    expect(result.page).toBe(2);
    expect(result.items).toHaveLength(2);
    expect(pageHref("/packages", query, 1)).toBe("/packages?sort=price");
  });
});
