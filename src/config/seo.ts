import "server-only";

import type { Metadata } from "next";

import { images, type WanderlyImage } from "./images";
import { getSearchOrigin, siteName } from "./site";

export const privateRobots = { index: false, follow: false } satisfies Metadata["robots"];

export const publicPages = {
  "/": { title: "Curated Travel & Small-Group Journeys", description: "Explore extraordinary destinations, thoughtful itineraries, and small-group travel with Wanderly." },
  "/destinations": { title: "Destinations", description: "Explore curated travel destinations across Asia, Europe, the Nordics, and island escapes." },
  "/packages": { title: "Travel Packages", description: "Compare travel itineraries, trip lengths, destinations, and sample rates for curated Wanderly journeys." },
  "/about": { title: "About", description: "Meet Wanderly and discover the principles behind its thoughtfully planned travel experiences." },
  "/contact": { title: "Contact", description: "Contact the Wanderly planning desk about itineraries, rooming, travel pace, and special requirements." },
  "/blog": { title: "Travel Journal", description: "Find itinerary inspiration and practical field notes for rail journeys, island hopping, and stays in Japan." },
  "/faq": { title: "Travel FAQs", description: "Find answers about booking requests, departure dates, solo travel, and what Wanderly trips include." },
} as const;

export function pageMetadata({ path, title, description, image = images.experience_travel_story, article = false }: {
  path: `/${string}`;
  title: string;
  description: string;
  image?: WanderlyImage;
  article?: boolean;
}): Metadata {
  const origin = getSearchOrigin();
  if (!origin) return { title, description, robots: privateRobots };
  const url = new URL(path, origin).href;
  const cover = { url: new URL(image.src, origin).href, width: image.width, height: image.height, alt: image.alt };
  const socialTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: article ? "article" : "website", title: socialTitle, description, url, siteName, images: [cover] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [cover] },
  };
}

export function publicPageMetadata(path: keyof typeof publicPages): Metadata {
  return pageMetadata({ path, ...publicPages[path] });
}
