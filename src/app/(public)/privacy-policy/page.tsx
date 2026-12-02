import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import Link from "next/link";
import { privateRobots } from "@/config/seo";

export const metadata = { title: "Privacy Policy", description: "Preview of Wanderly's policy on customer information.", robots: privateRobots };

export default function PrivacyPolicyPage() {
  return <>
    <PageIntro current="Privacy Policy" title="Privacy Policy" description="Preview policy for the Wanderly website. The operator must approve this page before public use." />
    <div className="page-container grid max-w-3xl gap-6 pb-16">
      <DetailBlock title="Information this site collects"><p>Account, profile, booking, contact and newsletter forms collect the details needed for the action you request. Wanderly uses a session cookie to keep signed-in customers authenticated.</p></DetailBlock>
      <DetailBlock title="Why the information is used"><p>Account details support access and recovery. Booking details record a request and support travel planning. Contact messages and newsletter subscriptions are stored for their stated purposes.</p></DetailBlock>
      <DetailBlock title="Privacy questions"><p>Use the <Link className="text-primary underline" href="/contact">contact page</Link> for privacy questions. The operator will confirm retention periods, privacy contacts and applicable rights before launch.</p></DetailBlock>
    </div>
  </>;
}
