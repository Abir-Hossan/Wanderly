import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">The page may have moved or the address may be incorrect.</p>
      <Button asChild variant="outline">
        <Link href="/">Back to Wanderly</Link>
      </Button>
    </main>
  );
}
