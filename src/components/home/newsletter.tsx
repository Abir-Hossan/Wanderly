"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribe } from "@/features/newsletter/subscribe";
import { cn } from "@/lib/utils";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, action, pending] = useActionState(subscribe, "idle");
  const message = {
    idle: "",
    invalid: "Enter a valid email address.",
    subscribed: "Subscribed. Thank you for joining the Wanderly newsletter.",
    unavailable: "We could not save your subscription. Please try again later.",
    limited: "Too many requests. Please try again shortly.",
  }[state];

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="scroll-mt-6 border-y border-border bg-field">
      <div className="page-container py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Seasonal Dispatch</p>
        <h2 id="newsletter-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.75rem]">
          Get Inspired for Your Next Adventure
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Receive monthly destination guides, shoulder-season route notes, and newly curated Wanderly journeys.
        </p>
        <form action={action} aria-busy={pending} aria-label="Newsletter subscription" className="mx-auto mt-6 max-w-md">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <Input id="newsletter-email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254}
              required aria-invalid={state === "invalid" || undefined} aria-describedby="newsletter-status"
              disabled={pending || state === "subscribed"} placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-full bg-surface px-5" />
            <div hidden>
              <label htmlFor="newsletter-website">Website</label>
              <input id="newsletter-website" name="website" type="text" autoComplete="off" tabIndex={-1} />
            </div>
            <Button type="submit" disabled={pending || state === "subscribed"}>
              {pending ? "Subscribing…" : "Subscribe"}
            </Button>
          </div>
          <p id="newsletter-status" role="status" aria-atomic="true"
            className={cn("text-sm", message && "mt-3", state === "invalid" || state === "unavailable" || state === "limited" ? "text-destructive" : "text-primary")}>
            {message}
          </p>
        </form>
      </div>
    </section>
  );
}
