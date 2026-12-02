import nextEnv from "@next/env";

import { parseServerEnvironment } from "../src/lib/validations/environment.ts";

nextEnv.loadEnvConfig(process.cwd(), !process.env.VERCEL_ENV && process.env.NODE_ENV !== "production");

try {
  if (process.argv.includes("--vercel") && !["production", "preview", "development"].includes(process.env.VERCEL_ENV)) {
    throw new Error("Enable Vercel system environment variables before running the Vercel build.");
  }
  parseServerEnvironment(process.env);
  console.log("Server environment variables are valid.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Server environment validation failed.");
  process.exitCode = 1;
}
