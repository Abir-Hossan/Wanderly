import type { Metadata } from "next";
import type { ReactNode } from "react";

import { privateRobots } from "@/config/seo";
import { getSearchOrigin, siteName } from "@/config/site";

import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

const searchOrigin = getSearchOrigin();

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: "Discover destinations and explore curated travel packages with Wanderly.",
  ...(searchOrigin ? { metadataBase: new URL(searchOrigin) } : { robots: privateRobots }),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
