import "server-only";

import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";

import { getServerEnvironment } from "@/config/env.server";
import { getDatabase } from "@/lib/db";
import { recoveryEnabled, sendPasswordReset } from "./recovery-mail";

import * as schema from "@/lib/db/schema";

let auth: ReturnType<typeof createAuth> | undefined;

function createAuth() {
  const env = getServerEnvironment();

  return betterAuth({
    appName: "Wanderly",
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDatabase(), { provider: "pg", schema }),
    rateLimit: { enabled: true, storage: "database" },
    session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
    emailAndPassword: {
      enabled: true,
      autoSignIn: true,
      revokeSessionsOnPasswordReset: true,
      ...(recoveryEnabled() ? {
        sendResetPassword: async ({ user, url }: { user: { email: string }; url: string }) => {
          try {
            await sendPasswordReset(user.email, url);
          } catch {
            // Keep the response equivalent for registered and unregistered addresses.
            console.error("Wanderly password reset email delivery failed.");
          }
        },
      } : {}),
    },
  });
}

export function getAuth() {
  auth ??= createAuth();
  return auth;
}
