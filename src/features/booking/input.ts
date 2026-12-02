import { z } from "zod";
import { emailAddress } from "@/lib/validations/email";

const name = z.string().trim().min(2).max(100);
export const bookingInput = z.object({
  requestKey: z.uuid(),
  departure: z.iso.date(),
  travelers: z.enum(["1", "2", "3", "4"]).transform(Number),
  quotedTotal: z.string().regex(/^\d{1,10}$/).transform(Number),
  leadName: name,
  leadEmail: emailAddress,
  phone: z.string().trim().min(7).max(30).regex(/^[0-9+().\s-]+$/),
  notes: z.string().trim().max(600),
  terms: z.literal("on"),
  guestNames: z.array(name).max(3),
}).refine((data) => data.guestNames.length === data.travelers - 1, {
  path: ["guestNames"], message: "Enter a name for each traveler.",
});

export type BookingInput = z.output<typeof bookingInput>;
