"use server";

import { z } from "zod";
import type { FormState } from "@/components/shared/action-form";
import { getDatabase } from "@/lib/db";
import { contactMessage } from "@/lib/db/schema";
import { emailAddress } from "@/lib/validations/email";
import { allowPublicSubmission } from "@/lib/server/rate-limit";

const messageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailAddress,
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(2500),
});

export async function submitContact(_state: FormState, data: FormData): Promise<FormState> {
  const submission = messageSchema.safeParse(Object.fromEntries(data));
  if (!submission.success) return { error: "Check your name, email, subject and message. The message needs at least 10 characters." };

  if (!data.get("website")) {
    try {
      if (!await allowPublicSubmission("contact", submission.data.email)) return { error: "Too many messages. Try again shortly." };
      await getDatabase().insert(contactMessage).values(submission.data);
    } catch {
      return { error: "We could not save your message. Please try again or use the direct contact details." };
    }
  }

  return { success: "Thank you. Your message was received." };
}
