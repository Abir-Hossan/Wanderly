import { publicPageMetadata } from "@/config/seo";

import Link from "next/link";
import { TravelStandard } from "@/components/home/travel-standard";
import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { Button } from "@/components/ui/button";

export const metadata = publicPageMetadata("/about");

export default function AboutPage() {
  return <>
    <PageIntro current="About" eyebrow="About Wanderly" title="We design journeys that leave room to breathe."
      description="Founded by route researchers, rail enthusiasts, and hospitality editors, Wanderly brings vetted stays, independent guides, and regional transit together in one place." />
    <section className="bg-primary text-white" aria-label="Sample company figures">
      <dl className="page-container grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
        {[
          ["Field-tested itineraries", "42+"], ["Curated countries", "18"], ["Sample traveler rating", "4.9 / 5"], ["Planning support", "24/7"],
        ].map(([label, value]) => <div key={label}><dt className="text-sm text-white/85">{label}</dt><dd className="font-display text-3xl font-bold">{value}</dd></div>)}
      </dl>
    </section>
    <div className="page-container grid gap-6 py-12 sm:grid-cols-2">
      <DetailBlock title="Our mission"><p>Make unhurried, authentic travel effortless to plan. We strip away hidden fees, rushed schedules, and overwhelming choices.</p></DetailBlock>
      <DetailBlock title="Our vision"><p>Support local neighborhoods and landscapes through local stays, regional transport, and trips planned around a sustainable pace.</p></DetailBlock>
    </div>
    <TravelStandard />
    <section className="page-container grid gap-6 py-12">
      <DetailBlock title="The people behind the routes">
        <p>Wanderly is an editorial travel company that works with independent hotels, local guides, and regional transport operators.</p>
        <p className="mt-3">Sample team profiles: Maya Lin, East Asia routes; Daniel Carter, alpine and Nordic routes; Sofia Alvarez, guest experience.</p>
      </DetailBlock>
      <div className="on-dark flex flex-wrap items-center justify-between gap-4 rounded-lg bg-primary p-6 text-white">
        <h2 className="text-2xl font-bold">Ready to plan your next journey?</h2>
        <div className="flex gap-3"><Button asChild variant="accent"><Link href="/packages">Explore Packages</Link></Button><Button asChild variant="inverse"><Link href="/contact">Contact Us</Link></Button></div>
      </div>
    </section>
  </>;
}
