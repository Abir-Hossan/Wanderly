import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  children: ReactNode;
  supporting?: ReactNode;
  link?: { label: string; href: string };
};

export function SectionHeading({ id, eyebrow, children, supporting, link }: Readonly<SectionHeadingProps>) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 id={id} className="mt-2 text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.12]">{children}</h2>
      </div>
      {supporting && <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{supporting}</p>}
      {link && (
        <Link href={link.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          {link.label}<ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
