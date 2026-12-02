import { describe, expect, it } from "vitest";

import { parseServerEnvironment } from "./environment";

describe("server environment validation", () => {
  const validEnvironment = {
    DATABASE_URL: "postgresql://localhost/wanderly",
    BETTER_AUTH_URL: "http://localhost:3000",
    BETTER_AUTH_SECRET: "synthetic-test-secret-never-use-in-deployment",
  };

  it("accepts a valid runtime configuration with no direct migration URL", () => {
    expect(parseServerEnvironment(validEnvironment)).toEqual(validEnvironment);
  });

  it("reports invalid variable names without echoing credentials or inputs", () => {
    const invalidDatabaseUrl = "http://user:synthetic-password@localhost/db";
    const invalidSecret = "synthetic-invalid";

    expect(() =>
      parseServerEnvironment({
        ...validEnvironment,
        DATABASE_URL: invalidDatabaseUrl,
        BETTER_AUTH_SECRET: invalidSecret,
      }),
    ).toThrow(/^Invalid server environment variables: DATABASE_URL, BETTER_AUTH_SECRET$/);
  });

  it("requires matching HTTPS origins and recovery email configuration on Vercel Production", () => {
    const production = {
      ...validEnvironment, VERCEL_ENV: "production", WANDERLY_SITE_URL: "https://travel.example.com",
    };
    expect(() => parseServerEnvironment(production)).toThrow(/BETTER_AUTH_URL, RESEND_API_KEY, WANDERLY_EMAIL_FROM$/);
    expect(() => parseServerEnvironment({
      ...production, BETTER_AUTH_URL: production.WANDERLY_SITE_URL, RESEND_API_KEY: "test-fixture",
      WANDERLY_EMAIL_FROM: "Wanderly <recovery@example.com>", WANDERLY_ENABLE_SANDBOX_PAYMENTS: "true",
    })).toThrow(/WANDERLY_ENABLE_SANDBOX_PAYMENTS$/);
    expect(() => parseServerEnvironment({
      ...production, BETTER_AUTH_URL: production.WANDERLY_SITE_URL,
      RESEND_API_KEY: "test-fixture", WANDERLY_EMAIL_FROM: "Wanderly <recovery@example.com>",
    })).not.toThrow();
  });

  it("requires an HTTPS auth origin for Vercel Preview and rejects a partial recovery setup", () => {
    expect(() => parseServerEnvironment({ ...validEnvironment, VERCEL_ENV: "preview" })).toThrow(/BETTER_AUTH_URL$/);
    expect(() => parseServerEnvironment({ ...validEnvironment, RESEND_API_KEY: "test-fixture" })).toThrow(/WANDERLY_EMAIL_FROM$/);
  });
});
