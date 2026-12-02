import { readFile } from "node:fs/promises";
import nextEnv from "@next/env";
import pg from "pg";

nextEnv.loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");
const connectionString = process.env.DATABASE_MIGRATION_URL ?? process.env.DATABASE_URL;
if (process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production") {
  console.error("The demonstration seed is only for local or disposable test databases.");
  process.exitCode = 1;
} else if (!connectionString) {
  console.error("Set DATABASE_MIGRATION_URL or DATABASE_URL before seeding.");
  process.exitCode = 1;
} else {
  const client = new pg.Client({ connectionString, connectionTimeoutMillis: 5000 });
  try {
    await client.connect();
    const sql = await readFile(new URL("./seed.sql", import.meta.url), "utf8");
    await client.query("BEGIN");
    await client.query(sql);
    await client.query("COMMIT");
    console.log("Wanderly sample catalog and departures are seeded.");
  } catch {
    await client.query("ROLLBACK").catch(() => {});
    console.error("Seeding failed. Check the database connection and run migrations first.");
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => {});
  }
}
