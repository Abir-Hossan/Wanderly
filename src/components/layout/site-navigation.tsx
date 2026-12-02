"use client";

import { Compass, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
    <Link href="/" className="inline-flex items-center gap-2 font-display text-xl font-bold text-primary">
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
      <div className="page-container flex min-h-20 items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:min-h-[5.125rem]">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {links.map(({ label, href }) => {
            const active = href === current;
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}
                className={cn("border-b-2 border-transparent py-2 text-sm font-semibold hover:border-secondary hover:text-primary", active && "border-secondary text-primary")}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center justify-self-end gap-6 lg:flex">
          {signInHref && <Link href={signInHref} className="text-sm font-semibold hover:underline">Sign In</Link>}
          <Button asChild size="compact" className="min-w-34"><Link href={exploreHref}>Explore Trips</Link></Button>
        </div>
        <div className="lg:hidden">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open navigation">
                <Menu aria-hidden="true" className="size-5" />
              </Button>
            </DialogTrigger>
            <DialogContent drawer>
              <DialogTitle>Wanderly</DialogTitle>
              <DialogDescription className="sr-only">Main navigation</DialogDescription>
              <nav className="mt-8 grid gap-1" aria-label="Mobile navigation">
                {links.map(({ label, href }) => (
                  <DialogClose asChild key={href}>
                    <Link href={href} aria-current={href === current ? "page" : undefined}
                      className={cn("rounded-md px-3 py-3 text-sm font-semibold hover:bg-tint", href === current && "bg-tint text-primary")}>
                      {label}
                    </Link>
                  </DialogClose>
                ))}
                {signInHref && (
                  <DialogClose asChild><Link href={signInHref} className="rounded-md px-3 py-3 text-sm font-semibold hover:bg-tint">Sign In</Link></DialogClose>
                )}
                <DialogClose asChild>
                  <Button asChild className="mt-4"><Link href={exploreHref}>Explore Trips</Link></Button>
                </DialogClose>
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
