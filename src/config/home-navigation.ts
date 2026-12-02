import "server-only";

import type { FooterLink } from "@/components/layout/site-footer";

export const homeNavigation = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks = [
  ...homeNavigation.slice(0, 4),
  { label: "Journal", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Newsletter", href: "/#newsletter" },
];

export const footerDestinations = [
  { label: "Bali, Indonesia", href: "/destinations/bali" },
  { label: "Swiss Alps, Switzerland", href: "/destinations/switzerland" },
  { label: "Kyoto & Naoshima, Japan", href: "/destinations/japan" },
  { label: "Maldives & Thailand", href: "/destinations/maldives" },
  { label: "South Coast, Iceland", href: "/destinations/iceland" },
];

export const footerContact = [
  { label: "hello@wanderly.travel", href: "mailto:hello@wanderly.travel" },
  { label: "+1 (415) 890-4312", href: "tel:+14158904312" },
];

function configuredLink(label: string, value: string | undefined): FooterLink {
  if (!value) return { label };

  const site = new URL("https://wanderly.invalid");
  try {
    const url = new URL(value, site);
    if (value.startsWith("https://") && url.protocol === "https:" && !url.username && !url.password) {
      return { label, href: url.href };
    }
    if (value.startsWith("/") && url.origin === site.origin && !url.pathname.startsWith("//")) {
      return { label, href: url.pathname + url.search + url.hash };
    }
  } catch {
    // Keep the Figma label visible until an approved destination is available.
  }
  return { label };
}

export const footerLegal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms" },
];

export const footerSocials = [
  configuredLink("Instagram", process.env.WANDERLY_INSTAGRAM_URL),
  configuredLink("Pinterest", process.env.WANDERLY_PINTEREST_URL),
  configuredLink("YouTube", process.env.WANDERLY_YOUTUBE_URL),
];
