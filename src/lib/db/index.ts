import "server-only";

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { getServerEnvironment } from "@/config/env.server";

import * as schema from "./schema";

declare global {
  var wanderlyDevelopmentPool: Pool | undefined;
}

let database: ReturnType<typeof createDatabase> | undefined;

function createDatabase() {
  const { DATABASE_URL } = getServerEnvironment();
  const development = process.env.NODE_ENV === "development";
  const pool = (development ? globalThis.wanderlyDevelopmentPool : undefined)
    ?? new Pool({ connectionString: DATABASE_URL, max: 5, connectionTimeoutMillis: 5000 });

  if (development) {
    globalThis.wanderlyDevelopmentPool = pool;
  }

  return drizzle(pool, { schema });
}

export function getDatabase() {
  database ??= createDatabase();
  return database;
}
