export const siteName = "Wanderly";

export function readSiteOrigin(value: string | undefined) {
  if (!value || !URL.canParse(value)) return undefined;
  const url = new URL(value);
  return url.protocol === "https:" && url.origin === value ? url.origin : undefined;
}

export function getSearchOrigin(values: Record<string, string | undefined> = process.env) {
  if (values.VERCEL_ENV && values.VERCEL_ENV !== "production") return undefined;
  return readSiteOrigin(values.WANDERLY_SITE_URL);
}

export function allowSandboxPayments(values: Record<string, string | undefined> = process.env) {
  if (values.WANDERLY_ENABLE_SANDBOX_PAYMENTS !== "true") return false;
  if (values.VERCEL_ENV) return values.VERCEL_ENV === "preview";
  return values.NODE_ENV !== "production";
}
