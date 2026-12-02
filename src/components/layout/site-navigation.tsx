"use client";

import { Compass, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { ResponsiveDrawer } from "@/components/ui/responsive-drawer";
import { cn } from "@/lib/utils";

export type NavigationLink = { label: string; href: string };

type SiteNavigationProps = {
  links: readonly NavigationLink[];
  activeHref?: string;
  exploreHref: string;
  signInHref?: string;
};

function Brand() {
  return (
    <Link href="/" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-display text-xl font-bold text-primary">
      <Compass aria-hidden="true" className="size-5 text-secondary" />
      Wanderly
    </Link>
  );
}

export function SiteNavigation({ links, activeHref, exploreHref, signInHref }: Readonly<SiteNavigationProps>) {
  const pathname = usePathname();
  const current = activeHref ?? links.find(({ href }) => href === pathname || (href !== "/" && pathname?.startsWith(href + "/")))?.href;
  return (
    <header className="border-b border-border bg-surface">
      <div className="page-container flex min-h-16 items-center justify-between gap-4 md:min-h-18 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:min-h-[5.125rem]">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex lg:gap-5">
          {links.map(({ label, href }) => {
            const active = href === current;
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}
                className={cn("inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-semibold hover:border-secondary hover:text-primary lg:px-1", active && "border-secondary text-primary")}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center justify-self-end gap-3 md:flex lg:gap-6">
          {signInHref && <Link href={signInHref} className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold hover:underline">Sign In</Link>}
          <Button asChild size="compact" className="hidden min-w-34 lg:inline-flex"><Link href={exploreHref}>Explore Trips</Link></Button>
        </div>
        <div className="md:hidden">
          <ResponsiveDrawer title="Wanderly" description="Explore Wanderly and manage your account." until="md"
            trigger={<Button variant="ghost" size="icon" aria-label="Open navigation">
                <Menu aria-hidden="true" className="size-5" />
              </Button>}>
              <nav className="grid gap-1" aria-label="Mobile navigation">
                {links.map(({ label, href }) => (
                  <DialogClose asChild key={href}>
                    <Link href={href} aria-current={href === current ? "page" : undefined}
                      className={cn("flex min-h-11 items-center rounded-md px-3 py-3 text-sm font-semibold hover:bg-tint", href === current && "bg-tint text-primary")}>
                      {label}
                    </Link>
                  </DialogClose>
                ))}
                {signInHref && (
                  <DialogClose asChild><Link href={signInHref} className="flex min-h-11 items-center rounded-md px-3 py-3 text-sm font-semibold hover:bg-tint">Sign In</Link></DialogClose>
                )}
                <DialogClose asChild>
                  <Button asChild className="mt-4"><Link href={exploreHref}>Explore Trips</Link></Button>
                </DialogClose>
              </nav>
          </ResponsiveDrawer>
        </div>
      </div>
    </header>
  );
}
