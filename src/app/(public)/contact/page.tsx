import { publicPageMetadata } from "@/config/seo";

import Link from "next/link";
import { ActionForm } from "@/components/shared/action-form";
import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { Accordion } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { faq } from "@/config/catalog";
import { footerContact } from "@/config/home-navigation";
import { submitContact } from "@/features/contact/actions";

export const metadata = publicPageMetadata("/contact");

export default function ContactPage() {
  return <>
    <PageIntro current="Contact" eyebrow="Concierge & Support" title="Speak with a Wanderly route specialist"
      description="Questions about departure dates, custom pacing, or an active booking? Tell our planning desk how we can help." />
    <section className="bg-background">
      <div className="page-container grid items-start gap-6 py-12 lg:grid-cols-[1.5fr_1fr]">
        <DetailBlock title="Send us a message">
          <ActionForm action={submitContact} submit="Send Message">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1 font-semibold">Full name<Input name="name" autoComplete="name" required maxLength={100} /></label>
              <label className="grid gap-1 font-semibold">Email address<Input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            </div>
            <label className="grid gap-1 font-semibold">Subject<Input name="subject" required minLength={3} maxLength={120} /></label>
            <label className="grid gap-1 font-semibold">Message<textarea name="message" required minLength={10} maxLength={2500} rows={5} className="w-full min-w-0 rounded-md border border-input bg-background p-3 text-base md:text-sm" /></label>
            <div hidden><label>Website<Input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          </ActionForm>
        </DetailBlock>
        <div className="grid gap-6">
          <DetailBlock title="Direct Channels">
            <ul className="space-y-3">{footerContact.map((link) => <li key={link.href}><Link href={link.href} className="font-semibold text-primary underline">{link.label}</Link></li>)}</ul>
            <p className="mt-4">Planning desk hours: Monday to Friday, 8 a.m. to 6 p.m. Pacific time (sample).</p>
          </DetailBlock>
          <DetailBlock title="San Francisco studio"><p>420 Jackson Street, Suite 300, San Francisco (sample address). Studio visits are by appointment.</p></DetailBlock>
        </div>
      </div>
    </section>
    <section className="page-container py-12"><div className="mx-auto max-w-3xl">
      <h2 className="mb-5 text-3xl font-bold">Frequently Asked Questions</h2>
      <Accordion items={faq} defaultOpen="departures" />
      <Link href="/faq" className="mt-5 inline-block font-semibold text-primary underline">See all FAQs</Link>
    </div></section>
  </>;
}
