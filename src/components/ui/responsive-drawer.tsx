"use client";

import { useEffect, useState, type ReactNode } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./dialog";

export function ResponsiveDrawer({ title, description, trigger, until, side = "start", children }: Readonly<{
  title: string;
  description: string;
  trigger: ReactNode;
  until: "md" | "lg";
  side?: "start" | "end";
  children: ReactNode;
}>) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia(until === "md" ? "(min-width: 48rem)" : "(min-width: 64rem)");
    function closeOnWideScreen(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    query.addEventListener("change", closeOnWideScreen);
    return () => query.removeEventListener("change", closeOnWideScreen);
  }, [open, until]);

  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>{trigger}</DialogTrigger>
    <DialogContent drawer={side}>
      <DialogTitle>{title}</DialogTitle>
      <DialogDescription>{description}</DialogDescription>
      <div className="mt-5">{children}</div>
    </DialogContent>
  </Dialog>;
}
