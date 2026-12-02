import { z } from "zod";

import { readSiteOrigin } from "../../config/site.ts";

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
  const invalid = new Set(result.success ? [] : result.error.issues.map((issue) => issue.path.join(".")));
  const site = values.WANDERLY_SITE_URL;
  const siteOrigin = readSiteOrigin(site);
  const production = values.VERCEL_ENV === "production";

  if ((production || site) && !siteOrigin) invalid.add("WANDERLY_SITE_URL");
  if (production && siteOrigin && values.BETTER_AUTH_URL !== siteOrigin) invalid.add("BETTER_AUTH_URL");
  if (values.VERCEL_ENV === "preview" && !readSiteOrigin(values.BETTER_AUTH_URL)) invalid.add("BETTER_AUTH_URL");
  if (production && values.WANDERLY_ENABLE_SANDBOX_PAYMENTS === "true") invalid.add("WANDERLY_ENABLE_SANDBOX_PAYMENTS");
  if ((production || values.WANDERLY_EMAIL_FROM?.trim()) && !values.RESEND_API_KEY?.trim()) invalid.add("RESEND_API_KEY");
  if ((production || values.RESEND_API_KEY?.trim()) && !values.WANDERLY_EMAIL_FROM?.trim()) invalid.add("WANDERLY_EMAIL_FROM");

  if (!result.success || invalid.size) {
    throw new Error(`Invalid server environment variables: ${[...invalid].join(", ")}`);
  }

  return result.data;
}
