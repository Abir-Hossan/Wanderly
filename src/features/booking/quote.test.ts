import { describe, expect, it } from "vitest";
import { canRequestCancellation, quoteFor, tripEnd } from "./quote";

describe("booking request rules", () => {
  it("uses integer cents and inclusive dates", () => {
    expect(quoteFor(289000, 12000, 2)).toEqual({ basePrice: 578000, fees: 24000, total: 602000 });
    expect(tripEnd("2027-12-29", 7)).toBe("2028-01-04");
  });

  it("allows only eligible statuses more than 30 UTC days before departure", () => {
    const now = new Date("2027-01-01T19:00:00Z");
    expect(canRequestCancellation("requested", "2027-01-31", now)).toBe(false);
    expect(canRequestCancellation("confirmed", "2027-02-01", now)).toBe(true);
    expect(canRequestCancellation("cancellation_requested", "2027-02-01", now)).toBe(false);
  });
});
