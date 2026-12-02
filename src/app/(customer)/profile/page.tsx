import Link from "next/link";
import { SignOutButton } from "@/components/auth/auth-form";
import { CustomerNav } from "@/components/customer/customer-nav";
import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { Button } from "@/components/ui/button";
import { requireCustomer } from "@/lib/auth/customer";
import { readProfile } from "@/features/customer/queries";

export const metadata = { title: "My Profile", description: "View your Wanderly profile and account preferences." };

export default async function ProfilePage() {
  const customer = await requireCustomer("/profile");
  const profile = await readProfile(customer.id);

  return <>
    <PageIntro current="Profile" title="Your Profile" />
    <div className="page-container pb-16">
      <CustomerNav current="/profile" />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <DetailBlock title="Personal details">
          <dl className="grid gap-3">
            <div><dt className="font-bold">Full name</dt><dd>{customer.name}</dd></div>
            <div><dt className="font-bold">Email address</dt><dd>{customer.email}</dd></div>
            <div><dt className="font-bold">Phone</dt><dd>{profile?.phone || "Not provided"}</dd></div>
            <div><dt className="font-bold">Country or region</dt><dd>{profile?.country || "Not provided"}</dd></div>
          </dl>
          <Button className="mt-5" asChild><Link href="/profile/edit">Edit profile</Link></Button>
        </DetailBlock>
        <DetailBlock title="Account settings">
          <p>Travel update preference: {profile?.travelUpdates ? "On" : "Off"}.</p>
          <Link href="/forgot-password" className="my-4 inline-block font-semibold text-primary underline">Reset password</Link>
          <SignOutButton />
        </DetailBlock>
      </div>
    </div>
  </>;
}
