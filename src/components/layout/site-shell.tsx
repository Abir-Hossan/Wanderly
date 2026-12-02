import type { ReactNode } from "react";

import { footerContact, footerDestinations, footerLegal, footerQuickLinks, footerSocials, homeNavigation } from "@/config/home-navigation";
import { SiteFooter } from "./site-footer";
import { SiteNavigation } from "./site-navigation";

export function SiteShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <a href="#main-content" className="sr-only z-50 bg-surface p-3 focus:not-sr-only focus:absolute">Skip to content</a>
      <SiteNavigation links={homeNavigation} exploreHref="/packages" signInHref="/login" />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <SiteFooter quickLinks={footerQuickLinks} popularDestinations={footerDestinations} contact={footerContact} social={footerSocials} legal={footerLegal} />
    </>
  );
}
