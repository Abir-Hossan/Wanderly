import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/config/env.server", () => ({
  getServerEnvironment: () => ({ BETTER_AUTH_SECRET: "sandbox-test-fixture-only-never-deploy" }),
}));

import { sandboxProvider } from "./provider.server";

describe("sandbox verification", () => {
  it("binds verification to the booking id, minor amount and currency", async () => {
    const order = { bookingId: "test-booking", amountMinor: 60000, currency: "USD" };
    const { reference } = await sandboxProvider.createSession(order);
    const result = await sandboxProvider.verifySession(order, reference);
    expect(sandboxProvider.mode).toBe("sandbox");
    expect(result).toMatchObject({ amountMinor: 60000, currency: "USD" });
    expect(await sandboxProvider.verifySession({ ...order, amountMinor: 1 }, reference)).toBeNull();
    expect(await sandboxProvider.verifySession({ ...order, bookingId: "different" }, reference)).toBeNull();
    expect(await sandboxProvider.verifySession({ ...order, currency: "EUR" }, reference)).toBeNull();
  });
});
