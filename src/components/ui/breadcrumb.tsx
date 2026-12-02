import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";

type BreadcrumbItem = { label: string; href: string };

export function Breadcrumb({ ancestors, current }: Readonly<{
  ancestors: readonly BreadcrumbItem[];
  current: string;
}>) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        {ancestors.map(({ href, label }) => (
          <Fragment key={href}>
            <li><Link href={href} className="hover:underline">{label}</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3" /></li>
          </Fragment>
        ))}
        <li aria-current="page" className="font-semibold text-foreground">{current}</li>
      </ol>
    </nav>
  );
}
