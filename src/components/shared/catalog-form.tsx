import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ResponsiveDrawer } from "@/components/ui/responsive-drawer";

export function FilterSelect({ name, label, value, options }: Readonly<{ name: string; label: string; value: string; options: readonly { value: string; label: string }[] }>) {
  return <label className="grid gap-1 text-sm font-semibold">{label}
    <Select name={name} defaultValue={value}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </Select>
  </label>;
}

export function CatalogForm({ path, query, placeholder, vertical = false, children }: Readonly<{
  path: string; query: string; placeholder: string; vertical?: boolean; children: ReactNode;
}>) {
  function form(className: string) {
    return <form action={path} method="get" aria-label="Catalog filters" className={className}>
      <label className="grid gap-1 text-sm font-semibold">Search
        <Input name="q" defaultValue={query} placeholder={placeholder} maxLength={100} />
      </label>
      {children}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="compact">Apply filters</Button>
        <Link href={path} className="inline-flex min-h-11 items-center px-2 text-sm text-primary underline">Clear</Link>
      </div>
    </form>;
  }

  return <>
    <div className="lg:hidden">
      <ResponsiveDrawer title="Filter results" description="Search, filter and sort the catalog." until="lg" side="end"
        trigger={<Button variant="outline"><SlidersHorizontal aria-hidden="true" className="size-4" />Filters</Button>}>
        {form("grid gap-4")}
      </ResponsiveDrawer>
    </div>
    <div className="hidden min-w-0 lg:block">
      {form(vertical
        ? "grid gap-4 rounded-lg border border-border bg-surface p-5"
        : "grid items-end gap-4 rounded-lg border border-border bg-surface p-5 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))_auto]")}
    </div>
  </>;
}

export const filterOptions = (all: string, values: readonly string[]) =>
  [{ value: "", label: all }, ...values.map((value) => ({ value, label: value }))];
