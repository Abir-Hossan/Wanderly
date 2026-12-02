import { describe, expect, it } from "vitest";

import { customerReturnPath } from "./return-path";

describe("customer return paths", () => {
  it("retains local paths, queries, and fragments after normalization", () => {
    expect(customerReturnPath("/booking/./kyoto-naoshima?travelers=3#dates"))
      .toBe("/booking/kyoto-naoshima?travelers=3#dates");
  });

  it.each([
    undefined, "", "https://example.test/profile", "//example.test/profile", "//wanderly.invalid/wishlist",
    "/\\example.test/profile", "/%2Fexample.test/profile", "/%5Cexample.test/profile", "/%0Aprofile",
    "/%E0%A4", "/login/", "/%6cogin", "/register?next=/wishlist", "/forgot-password", "/reset-password",
  ])("uses the profile for unsupported target %s", (path) => {
    expect(customerReturnPath(path)).toBe("/profile");
  });
});
