import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { privateRobots } from "@/config/seo";

export const metadata = { robots: privateRobots };
export const dynamic = "force-dynamic";

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
