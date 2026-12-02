import { describe, expect, it } from "vitest";

import { allowSandboxPayments, getSearchOrigin, readSiteOrigin } from "./site";

const origin = "https://travel.example.com";

describe("canonical origins and payment environments", () => {
  it.each([undefined, "http://travel.example.com", "https://user@travel.example.com", `${origin}/`, `${origin}?p=1`, `${origin}#start`])(
    "rejects non-canonical or insecure origin %s",
    (value) => expect(readSiteOrigin(value)).toBeUndefined(),
  );

  it("indexes an explicitly configured production origin and keeps preview out of search", () => {
    expect(getSearchOrigin({ WANDERLY_SITE_URL: origin, VERCEL_ENV: "production" })).toBe(origin);
    expect(getSearchOrigin({ WANDERLY_SITE_URL: origin, VERCEL_ENV: "preview" })).toBeUndefined();
  });

  it("allows explicit sandbox opt-in only in preview or local non-production", () => {
    const option = { WANDERLY_ENABLE_SANDBOX_PAYMENTS: "true", NODE_ENV: "production" };
    expect(allowSandboxPayments({ ...option, VERCEL_ENV: "production" })).toBe(false);
    expect(allowSandboxPayments(option)).toBe(false);
    expect(allowSandboxPayments({ ...option, VERCEL_ENV: "preview" })).toBe(true);
    expect(allowSandboxPayments({ VERCEL_ENV: "preview" })).toBe(false);
  });
});
