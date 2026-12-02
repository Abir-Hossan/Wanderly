import Link from "next/link";

import { getCustomerSession } from "@/lib/auth/customer";
import { isWishlisted } from "@/features/customer/queries";
import { changeWishlist } from "@/features/customer/actions";
import { ActionForm } from "@/components/shared/action-form";
import { Button } from "@/components/ui/button";

export async function WishlistControl({ slug }: Readonly<{ slug: string }>) {
  const session = await getCustomerSession();
  if (!session) return <Button asChild variant="outline"><Link href={`/login?next=${encodeURIComponent(`/packages/${slug}`)}`}>Sign in to save</Link></Button>;
  const saved = await isWishlisted(session.user.id, slug);
  return <ActionForm action={changeWishlist.bind(null, slug, !saved)} submit={saved ? "Remove from wishlist" : "Save to wishlist"} />;
}
