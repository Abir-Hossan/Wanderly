export function RouteSkeleton({ kind = "cards" }: Readonly<{ kind?: "cards" | "form" }>) {
  return <div className="page-container py-10 sm:py-16" role="status">
    <span className="sr-only">Loading page</span>
    <div aria-hidden="true" className="space-y-8 motion-safe:animate-pulse">
      <div className="space-y-3">
        <div className="h-4 w-24 rounded bg-field" />
        <div className="h-10 w-3/4 max-w-lg rounded-lg bg-field" />
        <div className="h-4 w-4/5 max-w-md rounded bg-field" />
      </div>
      {kind === "cards" ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => <div key={item} className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="aspect-4/3 bg-field" />
          <div className="grid gap-3 p-5"><div className="h-5 w-2/3 rounded bg-field" /><div className="h-4 w-3/4 rounded bg-field" /></div>
        </div>)}
      </div> : <div className="grid items-start gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-4 rounded-lg border border-border bg-surface p-5">
          {[1, 2, 3, 4].map((item) => <div key={item} className="h-11 rounded-md bg-field" />)}
        </div>
        <div className="h-36 rounded-lg bg-field" />
      </div>}
    </div>
  </div>;
}
