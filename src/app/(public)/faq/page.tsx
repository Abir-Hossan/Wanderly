import { publicPageMetadata } from "@/config/seo";

import { Accordion } from "@/components/ui/accordion";
import { PageIntro } from "@/components/shared/page-frame";
import { faq } from "@/config/catalog";

export const metadata = publicPageMetadata("/faq");

export default function FaqPage() {
  return <>
    <PageIntro current="FAQ" title="Frequently Asked Questions" description="Answers about departures, inclusions, and booking requests." />
    <div className="page-container pb-16"><div className="mx-auto max-w-3xl"><Accordion items={faq} defaultOpen="departures" /></div></div>
  </>;
}
