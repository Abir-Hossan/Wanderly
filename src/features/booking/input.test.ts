import { describe, expect, it } from "vitest";
import { bookingInput } from "./input";

const request = {
  requestKey: "00000000-0000-4000-8000-000000000001",
  departure: "2028-02-29", travelers: "2", quotedTotal: "602000", leadName: "Sample Traveler",
  leadEmail: "sample@example.test", phone: "+1 123 456 7890", notes: "", terms: "on",
  guestNames: ["Second Traveler"],
};

describe("booking input", () => {
  it("requires a name for each non-lead traveler and parses cents as an integer", () => {
    expect(bookingInput.parse(request).quotedTotal).toBe(602000);
    expect(bookingInput.safeParse({ ...request, guestNames: [] }).success).toBe(false);
    expect(bookingInput.safeParse({ ...request, quotedTotal: "0.01" }).success).toBe(false);
  });

  it("rejects invalid calendar dates, oversized parties and missing consent", () => {
    expect(bookingInput.safeParse({ ...request, departure: "2027-02-29" }).success).toBe(false);
    expect(bookingInput.safeParse({ ...request, travelers: "5" }).success).toBe(false);
    expect(bookingInput.safeParse({ ...request, terms: null }).success).toBe(false);
  });
});
