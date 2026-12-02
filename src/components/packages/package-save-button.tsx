"use client";

import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PackageSaveButtonProps = {
  title: string;
  saved: boolean;
  onToggle: () => void;
  disabled?: boolean;
};

export function PackageSaveButton({ title, saved, onToggle, disabled }: Readonly<PackageSaveButtonProps>) {
  return (
    <Button size="icon" variant="outline" aria-label={`Save ${title}`} aria-pressed={saved}
      onClick={onToggle} disabled={disabled} className="border-border bg-surface">
      <Heart aria-hidden="true" className={cn("size-4", saved && "fill-current")} />
    </Button>
  );
}
