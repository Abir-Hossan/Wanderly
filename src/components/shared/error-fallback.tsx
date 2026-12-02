import { Button } from "@/components/ui/button";

export function ErrorFallback({ retry }: Readonly<{ retry: () => void }>) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">We could not load this page. Please try again.</p>
      <Button type="button" onClick={retry}>Try again</Button>
    </main>
  );
}
