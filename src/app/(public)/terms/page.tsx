import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { privateRobots } from "@/config/seo";

export const metadata = { title: "Terms and Conditions", description: "Preview of Wanderly's booking request and cancellation terms.", robots: privateRobots };

export default function TermsPage() {
  return <>
    <PageIntro current="Terms and Conditions" title="Terms and Conditions" description="Preview terms for sample journeys and reservation requests. Operator approval is required before public use." />
    <div className="page-container grid max-w-3xl gap-6 pb-16">
      <DetailBlock title="Sample rates and booking requests"><p>Listed rates are sample prices in USD. Submitting the form records a request. It does not charge a payment or guarantee availability. The final itinerary, price and applicable terms are confirmed separately.</p></DetailBlock>
      <DetailBlock title="Cancellation requests"><p>The preview allows online cancellation requests for eligible requested or confirmed trips more than 30 days before departure. A cancellation request is reviewed before the booking status changes to cancelled. Contact the planning desk for other cases.</p></DetailBlock>
    </div>
  </>;
}
