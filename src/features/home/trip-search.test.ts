import { describe, expect, it } from "vitest";

import { parseTripSearch, selectFeaturedTrips, tripSearchParams } from "./trip-search";

describe("homepage trip search", () => {
  it("filters by destination and an inclusive travel window", () => {
    const query = parseTripSearch({ q: " Japan ", departureFrom: "2027-10-14", returnBy: "2027-10-23", travelers: "3" });
    expect(selectFeaturedTrips(query).map((trip) => trip.id)).toEqual(["kyoto-naoshima"]);
    expect(tripSearchParams(query).get("travelers")).toBe("3");
    expect(selectFeaturedTrips({ ...query, windowDays: 9 })).toHaveLength(0);
  });

  it("rejects reversed ranges and impossible calendar dates", () => {
    const reversed = parseTripSearch({ departureFrom: "2027-10-14", returnBy: "2027-10-13" });
    const nonexistent = parseTripSearch({ departureFrom: "2027-02-29" });
    expect(reversed.invalidRange).toBe(true);
    expect(nonexistent.invalidRange).toBe(true);
    expect(selectFeaturedTrips(reversed)).toHaveLength(0);
  });
});
