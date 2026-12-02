import Link from "next/link";

import { Button } from "@/components/ui/button";

export function NotFoundContent() {
  return (
    <div className="page-container flex min-h-[55vh] flex-col items-start justify-center gap-4 py-12">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">The page may have moved or the address may be incorrect.</p>
      <Button asChild variant="outline">
        <Link href="/">Back to Wanderly</Link>
      </Button>
    </div>
  );
}
