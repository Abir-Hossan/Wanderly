import { z } from "zod";

export const emailAddress = z.string().trim().max(254).toLowerCase().pipe(z.email());
