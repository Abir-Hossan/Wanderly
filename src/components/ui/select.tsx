import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { fieldClassName } from "./input";

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative min-w-0">
      <select className={cn(fieldClassName, "block appearance-none pe-9", className)} {...props} />
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}
