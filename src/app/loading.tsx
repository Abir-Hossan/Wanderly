import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <p role="status" className="flex items-center gap-3 text-muted-foreground">
        <LoaderCircle aria-hidden="true" className="size-5 motion-safe:animate-spin" />
        Loading…
      </p>
    </main>
  );
}
