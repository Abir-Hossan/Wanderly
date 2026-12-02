import type { MetadataRoute } from "next";

import { articles, destinations, packages } from "@/config/catalog";
import { publicPages } from "@/config/seo";
import { getSearchOrigin } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSearchOrigin();
  if (!origin) return [];

  const paths = [
    ...Object.keys(publicPages),
    ...destinations.map(({ id }) => `/destinations/${id}`),
    ...packages.map(({ id }) => `/packages/${id}`),
    ...articles.map(({ id }) => `/blog/${id}`),
  ];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
