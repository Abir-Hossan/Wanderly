"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { FormState } from "@/components/shared/action-form";
import { publicSlug, readBookablePackage } from "@/features/catalog/queries.server";
import { requireCustomer } from "@/lib/auth/customer";
import { getDatabase } from "@/lib/db";
import { customerProfile, user, wishlist, wishlistItem } from "@/lib/db/schema";
import { allowAction } from "@/lib/server/rate-limit";

const accountDetails = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().max(30).regex(/^[0-9+().\s-]*$/),
  country: z.string().trim().max(80),
});

export async function saveProfile(_state: FormState, form: FormData): Promise<FormState> {
  const customer = await requireCustomer("/profile/edit");
  const result = accountDetails.safeParse(Object.fromEntries(form));
  if (!result.success) return { error: "Enter a name and valid personal details." };

  const { name, phone, country } = result.data;
  const travelUpdates = form.get("travelUpdates") === "on";
  try {
    if (!await allowAction("profile:update", customer.id, 15, 600)) return { error: "Too many profile updates. Try again shortly." };
    await getDatabase().transaction(async (tx) => {
      await tx.update(user).set({ name, updatedAt: new Date() }).where(eq(user.id, customer.id));
      await tx.insert(customerProfile).values({ userId: customer.id, phone, country, travelUpdates })
        .onConflictDoUpdate({ target: customerProfile.userId, set: { phone, country, travelUpdates } });
    });
  } catch {
    return { error: "We could not update your profile. Please try again." };
  }
  revalidatePath("/profile");
  redirect("/profile");
}

export async function changeWishlist(slug: string, save: boolean, _state: FormState, _form: FormData): Promise<FormState> {
  if (!publicSlug.safeParse(slug).success || typeof save !== "boolean") return { error: "This trip is unavailable." };
  const customer = await requireCustomer(save ? `/packages/${slug}` : "/wishlist");

  try {
    if (!await allowAction("wishlist:update", customer.id, 60, 600)) return { error: "Too many wishlist changes. Try again shortly." };
    const db = getDatabase();
    if (save) {
      if (!await readBookablePackage(slug)) return { error: "This trip is unavailable." };
      await db.transaction(async (tx) => {
        await tx.insert(wishlist).values({ userId: customer.id }).onConflictDoNothing({ target: wishlist.userId });
        const [list] = await tx.select({ id: wishlist.id }).from(wishlist).where(eq(wishlist.userId, customer.id)).limit(1);
        if (!list) throw new Error("Wishlist owner record unavailable.");
        await tx.insert(wishlistItem).values({ userId: customer.id, wishlistId: list.id, packageSlug: slug }).onConflictDoNothing();
      });
    } else {
      await db.delete(wishlistItem).where(and(eq(wishlistItem.userId, customer.id), eq(wishlistItem.packageSlug, slug)));
    }
  } catch {
    return { error: "Your list could not be updated. Please try again." };
  }

  revalidatePath("/wishlist");
  revalidatePath(`/packages/${slug}`);
  return { success: save ? "Saved to your wishlist." : "Removed from your wishlist." };
}
