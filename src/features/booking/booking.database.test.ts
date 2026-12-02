import { randomUUID } from "node:crypto";
import { and, asc, eq, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import * as schema from "@/lib/db/schema";
import type { BookingInput } from "./input";
import { todayUtc, tripEnd } from "./quote";
import { markCancellationRequested, requestBooking } from "./service.server";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/db", () => ({ getDatabase: () => testDb }));

const connectionString = process.env.WANDERLY_TEST_DATABASE_URL;
const pool = connectionString ? new Pool({ connectionString, connectionTimeoutMillis: 5000 }) : undefined;
const testDb = pool ? drizzle(pool, { schema }) : undefined;

const categoryId = randomUUID();
const destinationId = randomUUID();
const packageId = randomUUID();
const departureId = randomUUID();
const owners = [randomUUID(), randomUUID()];
const departure = tripEnd(todayUtc(), 45);
const slug = "test-" + packageId;

describe.skipIf(!testDb)("PostgreSQL booking transactions", () => {
  beforeAll(async () => {
    if (!testDb) return;
    await testDb.transaction(async (tx) => {
      await tx.insert(schema.user).values(owners.map((id) => ({ id, name: "Test customer", email: id + "@example.test" })));
      await tx.insert(schema.destinationCategory).values({ id: categoryId, slug, name: "Test category" });
      await tx.insert(schema.destination).values({
        id: destinationId, slug, title: "Test destination", region: "Test", categoryId, description: "Isolated fixture", published: true,
      });
      await tx.insert(schema.travelPackage).values({
        id: packageId, slug, destinationId, title: "Test package", description: "Isolated fixture", category: "Test",
        durationDays: 4, rateMinor: "10000", published: true,
      });
      await tx.insert(schema.packageDeparture).values({ id: departureId, packageId, startsOn: departure, capacity: 3 });
    });
  });

  afterAll(async () => {
    try {
      if (!testDb) return;
      await testDb.transaction(async (tx) => {
        await tx.delete(schema.booking).where(and(eq(schema.booking.packageId, packageId), inArray(schema.booking.userId, owners)));
        await tx.delete(schema.packageDeparture).where(eq(schema.packageDeparture.id, departureId));
        await tx.delete(schema.travelPackage).where(eq(schema.travelPackage.id, packageId));
        await tx.delete(schema.destination).where(eq(schema.destination.id, destinationId));
        await tx.delete(schema.destinationCategory).where(eq(schema.destinationCategory.id, categoryId));
        await tx.delete(schema.user).where(inArray(schema.user.id, owners));
      });
    } finally {
      await pool?.end();
    }
  });

  it("rejects a stale quote, prevents overbooking, replays safely and enforces ownership", async () => {
    if (!testDb) throw new Error("Test database unavailable.");
    const [first, second] = owners;
    if (!first || !second) throw new Error("Test fixtures unavailable.");

    const input: BookingInput = {
      requestKey: randomUUID(), departure, travelers: 2, quotedTotal: 20000,
      leadName: "Test Customer", leadEmail: "lead@example.test", phone: "+1 123 456 7890",
      notes: "", terms: "on", guestNames: ["Second Traveler"],
    };
    expect((await requestBooking(first, slug, { ...input, quotedTotal: 1 })).error).toMatch(/rate changed/i);
    const concurrent = await Promise.all([requestBooking(first, slug, input), requestBooking(second, slug, input)]);
    expect(concurrent.filter((result) => result.id)).toHaveLength(1);
    const id = concurrent.find((result) => result.id)?.id;
    if (!id) throw new Error("No booking created.");
    const owner = concurrent[0]?.id ? first : second;
    const other = owner === first ? second : first;
    expect((await requestBooking(owner, slug, input)).id).toBe(id);
    expect((await requestBooking(owner, slug, { ...input, leadName: "Changed" })).error).toMatch(/already used/i);
    expect(await markCancellationRequested(other, id)).toBe(false);
    expect(await markCancellationRequested(owner, id)).toBe(true);
    const [slot] = await testDb.select().from(schema.packageDeparture).where(eq(schema.packageDeparture.id, departureId));
    expect(slot?.reserved).toBe(2);
    const party = await testDb.select().from(schema.bookingTraveler).where(eq(schema.bookingTraveler.bookingId, id));
    expect(party).toHaveLength(2);
    const history = await testDb.select().from(schema.bookingStatusHistory).where(eq(schema.bookingStatusHistory.bookingId, id))
      .orderBy(asc(schema.bookingStatusHistory.createdAt));
    expect(history.map((entry) => entry.status)).toEqual(["requested", "cancellation_requested"]);
  });
});
