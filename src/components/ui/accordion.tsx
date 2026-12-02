"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

type AccordionItem = { id: string; title: string; body: ReactNode };

export function Accordion({ items, defaultOpen }: Readonly<{
  items: readonly AccordionItem[];
  defaultOpen?: string;
}>) {
  return (
    <AccordionPrimitive.Root type="single" collapsible defaultValue={defaultOpen} className="divide-y divide-border">
      {items.map(({ id, title, body }) => (
        <AccordionPrimitive.Item key={id} value={id}>
          <AccordionPrimitive.Header asChild>
            <h3 className="font-sans">
              <AccordionPrimitive.Trigger className="group flex min-h-11 w-full items-center justify-between gap-3 py-3 text-start text-sm font-semibold">
                {title}
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform motion-reduce:transition-none group-data-[state=open]:rotate-180" />
              </AccordionPrimitive.Trigger>
            </h3>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="pb-4 text-sm leading-relaxed text-muted-foreground">
            {body}
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
