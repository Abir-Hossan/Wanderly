import Link from "next/link";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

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
  return (
    <form action={path} method="get" aria-label="Catalog filters"
      className={vertical ? "grid content-start gap-4 rounded-lg border border-border bg-surface p-5" : "grid items-end gap-4 rounded-lg border border-border bg-surface p-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]"}>
      <label className="grid gap-1 text-sm font-semibold">Search
        <Input name="q" defaultValue={query} placeholder={placeholder} maxLength={100} />
      </label>
      {children}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="compact">Apply filters</Button>
        <Link href={path} className="text-sm text-primary underline">Clear</Link>
      </div>
    </form>
  );
}

export const filterOptions = (all: string, values: readonly string[]) =>
  [{ value: "", label: all }, ...values.map((value) => ({ value, label: value }))];
