import Link from "next/link";
import type { ReactNode } from "react";

import { homePackages } from "@/config/home-content";

export const homeCardGrid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function JourneyComparison() {
  return (
    <div id="journey-comparison" className="mt-6 scroll-mt-6 overflow-x-auto rounded-lg border border-border bg-background p-5">
      <h3 className="text-xl font-bold">Compare all journeys</h3>
      <table className="mt-3 w-full text-left text-sm">
        <thead><tr><th scope="col" className="py-2 pe-4">Journey</th><th scope="col" className="py-2 pe-4">Duration</th><th scope="col">Sample price</th></tr></thead>
        <tbody>
          {homePackages.map((trip) => (
            <tr key={trip.id} className="border-t border-border">
              <th scope="row" className="py-2 pe-4 font-semibold">
                <Link href={`/?trip=${trip.id}#journey-preview`} className="hover:underline">{trip.title}</Link>
              </th>
              <td className="py-2 pe-4">{trip.duration}</td><td>{trip.samplePrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HomePreview({ id, title, children, closeHref }: Readonly<{
  id: string; title: string; children: ReactNode; closeHref: string;
}>) {
  return (
    <aside id={id} aria-labelledby={id + "-title"} className="mt-6 scroll-mt-6 rounded-lg border border-border bg-surface p-5 sm:p-6">
      <h3 id={id + "-title"} className="text-2xl font-bold">{title}</h3>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
      <Link href={closeHref} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">Close preview</Link>
    </aside>
  );
}
