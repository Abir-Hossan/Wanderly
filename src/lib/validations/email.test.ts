import { describe, expect, it } from "vitest";

import { emailAddress } from "./email";

describe("shared email validation for public forms and checkout", () => {
  it("normalizes whitespace and casing before persistence", () => {
    expect(emailAddress.parse("  Traveler@Example.Test  ")).toBe("traveler@example.test");
  });

  it.each(["", "traveler@", "traveler@ example.test", `${"x".repeat(255)}@example.test`])(
    "rejects an invalid or oversized address %s",
    (value) => expect(emailAddress.safeParse(value).success).toBe(false),
  );
});
