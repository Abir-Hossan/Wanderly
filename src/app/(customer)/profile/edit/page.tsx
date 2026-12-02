import { CustomerNav } from "@/components/customer/customer-nav";
import { ActionForm } from "@/components/shared/action-form";
import { DetailBlock, PageIntro } from "@/components/shared/page-frame";
import { Input } from "@/components/ui/input";
import { saveProfile } from "@/features/customer/actions";
import { readProfile } from "@/features/customer/queries";
import { requireCustomer } from "@/lib/auth/customer";

export const metadata = { title: "Edit Profile", description: "Update the personal details and preferences for your Wanderly account." };

export default async function EditProfilePage() {
  const customer = await requireCustomer("/profile/edit");
  const profile = await readProfile(customer.id);

  return <>
    <PageIntro current="Edit Profile" ancestors={[{ label: "Profile", href: "/profile" }]} title="Edit Profile" />
    <div className="page-container pb-16">
      <CustomerNav current="/profile" />
      <DetailBlock title="Personal information">
        <ActionForm action={saveProfile} submit="Save Changes">
          <label className="grid gap-1 font-semibold">Full name<Input name="name" defaultValue={customer.name} required autoComplete="name" minLength={2} maxLength={100} /></label>
          <label className="grid gap-1 font-semibold">Phone<Input name="phone" type="tel" defaultValue={profile?.phone} autoComplete="tel" maxLength={30} /></label>
          <label className="grid gap-1 font-semibold">Country or region<Input name="country" defaultValue={profile?.country} autoComplete="country-name" maxLength={80} /></label>
          <label className="flex items-center gap-2"><input type="checkbox" name="travelUpdates" defaultChecked={profile?.travelUpdates} />Receive travel updates</label>
        </ActionForm>
      </DetailBlock>
    </div>
  </>;
}
