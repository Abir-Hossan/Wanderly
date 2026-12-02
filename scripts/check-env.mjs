import nextEnv from "@next/env";

import { parseServerEnvironment } from "../src/lib/validations/environment.ts";

nextEnv.loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");

try {
  parseServerEnvironment(process.env);
  console.log("Server environment variables are valid.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Server environment validation failed.");
  process.exitCode = 1;
}
