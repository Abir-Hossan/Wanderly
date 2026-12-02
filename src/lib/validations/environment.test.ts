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
});
