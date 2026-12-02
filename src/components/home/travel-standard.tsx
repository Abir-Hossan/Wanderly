import { Headset, Map, ShieldCheck, SlidersHorizontal } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  { title: "Carefully Curated Trips", body: "Every route is field-tested for pacing, scenic transit, and unhurried local stays.", icon: Map, tone: "bg-field" },
  { title: "Trusted Travel Partners", body: "We work directly with family-run hotels, local guides, and vetted regional operators.", icon: ShieldCheck, tone: "bg-tint" },
  { title: "Personalized Experiences", body: "Tailor departure dates, rooming, and daily pace for solo, couple, or family travel.", icon: SlidersHorizontal, tone: "bg-accent/15" },
  { title: "Dedicated Travel Support", body: "Reach a real travel specialist 24/7 before departure and throughout your journey.", icon: Headset, tone: "bg-field" },
];

export function TravelStandard() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="scroll-mt-6 border-y border-border bg-background">
      <div className="page-container py-12 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">The Wanderly Standard</p>
        <h2 id="approach-title" className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.12]">
          Thoughtful planning at every step
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, body, icon: Icon, tone }) => (
            <Card key={title}>
              <CardContent>
                <span className={`grid size-11 place-items-center rounded-full text-primary ${tone}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-3 font-sans text-sm font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
