import { CustomerNav } from "@/components/customer/customer-nav";
import { PackageCard } from "@/components/packages/package-card";
import { ActionForm } from "@/components/shared/action-form";
import { EmptyState, PageIntro } from "@/components/shared/page-frame";
import { getPackage } from "@/config/catalog";
import { changeWishlist } from "@/features/customer/actions";
import { readWishlist } from "@/features/customer/queries";
import { requireCustomer } from "@/lib/auth/customer";

export const metadata = { title: "My Wishlist", description: "See the journeys saved to your Wanderly wishlist." };

export default async function WishlistPage() {
  const customer = await requireCustomer("/wishlist");
  const items = await readWishlist(customer.id);
  const trips = items.flatMap((row) => {
    const trip = getPackage(row.packageSlug);
    return trip ? [trip] : [];
  });

  return <>
    <PageIntro current="Wishlist" title="Your Wishlist" description="Keep promising journeys together while you plan." />
    <div className="page-container pb-16">
      <CustomerNav current="/wishlist" />
      {trips.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trips.map((trip) => <div key={trip.id} className="grid content-start gap-3">
          <PackageCard {...trip} href={`/packages/${trip.id}`} />
          <ActionForm action={changeWishlist.bind(null, trip.id, false)} submit="Remove from wishlist" />
        </div>)}
      </div> : <EmptyState title="No saved packages yet" description="Save a trip from its package page to find it here later." href="/packages" label="Explore packages" />}
    </div>
  </>;
}
