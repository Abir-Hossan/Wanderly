import "server-only";

import { createHmac } from "node:crypto";
import { sql } from "drizzle-orm";
import { headers } from "next/headers";

import { getServerEnvironment } from "@/config/env.server";
import { getDatabase } from "@/lib/db";
import { actionRateLimit } from "@/lib/db/schema";

export async function allowAction(scope: string, subject: string, limit: number, windowSeconds: number) {
  const now = Date.now();
  const bucket = new Date(Math.floor(now / (windowSeconds * 1000)) * windowSeconds * 1000);
  const key = createHmac("sha256", getServerEnvironment().BETTER_AUTH_SECRET)
    .update(JSON.stringify([scope, subject])).digest("hex");

  const value = sql`case when ${actionRateLimit.windowStart} < ${bucket.toISOString()}::timestamptz then 1
    else least(${actionRateLimit.count} + 1, ${limit + 1}) end`;
  const [row] = await getDatabase().insert(actionRateLimit)
    .values({ key, windowStart: bucket, count: 1 })
    .onConflictDoUpdate({
      target: actionRateLimit.key,
      set: {
        count: value,
        windowStart: sql`greatest(${actionRateLimit.windowStart}, ${bucket.toISOString()}::timestamptz)`,
      },
    }).returning({ count: actionRateLimit.count });
  return Boolean(row && row.count <= limit);
}

export async function allowPublicSubmission(scope: string, email: string) {
  // Only use a platform-owned address header on Vercel. Other environments have a shared cap.
  const requestHeaders = await headers();
  const address = process.env.VERCEL === "1"
    ? requestHeaders.get("x-vercel-forwarded-for")?.split(",")[0]?.trim().slice(0, 64)
    : undefined;
  return await allowAction(scope + ":source", address || "shared", address ? 20 : 120, 600)
    && await allowAction(scope + ":recipient", email, 5, 600);
}
