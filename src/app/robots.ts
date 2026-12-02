import type { MetadataRoute } from "next";

import { getSearchOrigin } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const origin = getSearchOrigin();
  if (!origin) return { rules: { userAgent: "*", disallow: "/" } };

  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${origin}/sitemap.xml` };
}
