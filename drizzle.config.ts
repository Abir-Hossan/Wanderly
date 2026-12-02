import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

import { postgresUrl } from "./src/lib/validations/environment";

loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");

const migrationUrl = process.env.DATABASE_MIGRATION_URL ?? process.env.DATABASE_URL;
const parsedUrl = postgresUrl.safeParse(migrationUrl);

if (migrationUrl !== undefined && !parsedUrl.success) {
  throw new Error("Set DATABASE_MIGRATION_URL or DATABASE_URL to a PostgreSQL URL.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  migrations: { table: "wanderly_phase05_migrations", schema: "drizzle" },
  strict: true,
  ...(parsedUrl.success ? { dbCredentials: { url: parsedUrl.data } } : {}),
});
