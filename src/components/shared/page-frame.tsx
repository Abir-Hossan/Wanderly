import Link from "next/link";
import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { pageHref } from "@/features/catalog/filters";
import type { HomeSearchParams } from "@/features/home/trip-search";

type IntroProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  ancestors?: readonly { label: string; href: string }[];
  current?: string;
  dark?: boolean;
};

export function PageIntro({ title, description, eyebrow, ancestors = [], current, dark }: Readonly<IntroProps>) {
  return (
    <header className={dark ? "on-dark bg-foreground text-surface" : undefined}>
      <div className="page-container py-10 sm:py-16">
        {current && <div className={cn("mb-6", dark && "text-white [&_nav]:text-white/85 [&_[aria-current]]:text-white")}>
          <Breadcrumb ancestors={[{ label: "Home", href: "/" }, ...ancestors]} current={current} />
        </div>}
        {eyebrow && <p className={cn("mb-3 text-xs font-semibold uppercase tracking-widest", dark ? "text-white/85" : "text-primary")}>{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className={cn("mt-4 max-w-xl text-sm leading-relaxed sm:text-base", dark ? "text-white/85" : "text-muted-foreground")}>{description}</p>}
      </div>
    </header>
  );
}

export function EmptyState({ title, description, href, label }: Readonly<{ title: string; description: string; href?: string; label?: string }>) {
  return (
    <div className="rounded-lg border border-border bg-surface px-6 py-12 text-center">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">{description}</p>
      {href && label && <Button asChild variant="outline" className="mt-5"><Link href={href}>{label}</Link></Button>}
    </div>
  );
}

export function Pagination({ path, query, page, pageCount }: Readonly<{ path: string; query: HomeSearchParams; page: number; pageCount: number }>) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && <Button asChild size="compact" variant="outline"><Link href={pageHref(path, query, page - 1)}>Previous</Link></Button>}
      {Array.from({ length: pageCount }, (_, index) => {
        const value = index + 1;
        return <Button asChild size="icon" variant={value === page ? "default" : "outline"} key={value}>
          <Link href={pageHref(path, query, value)} aria-current={value === page ? "page" : undefined} aria-label={`Page ${value}`}>{value}</Link>
        </Button>;
      })}
      {page < pageCount && <Button asChild size="compact" variant="outline"><Link href={pageHref(path, query, page + 1)}>Next</Link></Button>}
    </nav>
  );
}

export function DetailBlock({ title, children }: Readonly<{ title: string; children: ReactNode }>) {
  return <section className="rounded-lg border border-border bg-surface p-5 sm:p-6">
    <h2 className="text-2xl font-bold">{title}</h2>
    <div className="mt-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
  </section>;
}
