import { z } from "zod";

export const postgresUrl = z.url({ protocol: /^(postgres|postgresql)$/ });

const authOrigin = z
  .url({ protocol: /^https?$/ })
  .refine((value) => URL.canParse(value) && new URL(value).origin === value, {
    message: "Use a canonical origin without credentials, a path, or a query.",
  });

const serverEnvironment = z.object({
  DATABASE_URL: postgresUrl,
  DATABASE_MIGRATION_URL: postgresUrl.optional(),
  BETTER_AUTH_URL: authOrigin,
  BETTER_AUTH_SECRET: z.string().min(32),
});

export function parseServerEnvironment(values: Record<string, string | undefined>) {
  const result = serverEnvironment.safeParse(values);

  if (!result.success) {
    const keys = [...new Set(result.error.issues.map((issue) => issue.path.join(".")))];
    throw new Error(`Invalid server environment variables: ${keys.join(", ")}`);
  }

  return result.data;
}
