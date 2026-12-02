import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppProviders } from "@/components/layout/app-providers";

import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "react-day-picker/style.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Wanderly",
    template: "%s | Wanderly",
  },
  description: "Discover destinations and explore curated travel packages with Wanderly.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
