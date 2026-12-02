"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { Button } from "./button";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

type DialogContentProps = ComponentProps<typeof DialogPrimitive.Content> & {
  drawer?: "start" | "end";
};

export function DialogContent({ children, className, drawer, ...props }: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-foreground/55 motion-safe:animate-[wanderly-fade-in_var(--duration-surface)_ease-out]" />
      <DialogPrimitive.Content
        className={cn(
          "fixed z-50 overflow-y-auto overscroll-contain border border-border bg-surface p-4 pt-8 text-foreground shadow-panel sm:p-6 sm:pt-8",
          drawer
            ? "inset-y-0 w-[min(24rem,92vw)]"
            : "left-1/2 top-1/2 max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg motion-safe:animate-[wanderly-fade-in_var(--duration-surface)_ease-out]",
          drawer === "start" && "left-0 motion-safe:animate-[wanderly-drawer-in_var(--duration-surface)_ease-out]",
          drawer === "end" && "right-0 motion-safe:animate-[wanderly-drawer-end-in_var(--duration-surface)_ease-out]",
          className,
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close asChild>
          <Button variant="ghost" size="icon" aria-label="Close" className="absolute end-2 top-2">
            <X aria-hidden="true" className="size-5" />
          </Button>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn("pe-12 font-display text-2xl font-semibold", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("mt-2 text-sm text-muted-foreground", className)} {...props} />;
}
