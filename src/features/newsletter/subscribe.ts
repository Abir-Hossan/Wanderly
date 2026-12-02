"use server";

import { getDatabase } from "@/lib/db";
import { newsletterSubscription } from "@/lib/db/schema";
import { emailAddress } from "@/lib/validations/email";

export type NewsletterState = "idle" | "invalid" | "subscribed" | "unavailable";

export async function subscribe(_state: NewsletterState, data: FormData): Promise<NewsletterState> {
  const email = emailAddress.safeParse(data.get("email"));
  if (!email.success) return "invalid";

  // Silently accept the honeypot without storing bot submissions.
  if (data.get("website")) return "subscribed";

  try {
    await getDatabase().insert(newsletterSubscription)
      .values({ email: email.data })
      .onConflictDoNothing({ target: newsletterSubscription.email });
    return "subscribed";
  } catch {
    return "unavailable";
  }
}
