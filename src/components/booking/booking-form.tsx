"use client";

import Link from "next/link";
import { useState } from "react";
import { AssetImage } from "@/components/shared/asset-image";
import { useRetainedFormAction, type FormState } from "@/components/shared/action-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { TravelPackage } from "@/config/catalog";
import { money, quoteFor, tripEnd } from "@/features/booking/quote";

export function BookingForm({ trip, defaults, requestKey, departures, action }: Readonly<{
  trip: Pick<TravelPackage, "title" | "duration" | "price" | "fee" | "days" | "image" | "location">;
  defaults: { name: string; email: string; phone: string; departure: string; travelers: number };
  requestKey: string;
  departures: readonly { startsOn: string; available: number }[];
  action: (state: FormState, form: FormData) => Promise<FormState>;
}>) {
  const [departure, setDeparture] = useState(defaults.departure);
  const [travelers, setTravelers] = useState(defaults.travelers);
  const { state, submitAction, onSubmit, pending } = useRetainedFormAction(action);
  const amounts = quoteFor(trip.price, trip.fee, travelers);
  const selected = departures.find((item) => item.startsOn === departure);

  return <form action={submitAction} onSubmit={onSubmit} aria-busy={pending}
    className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
    <input name="requestKey" type="hidden" value={requestKey} />
    <input name="quotedTotal" type="hidden" value={amounts.total} />
    <div className="grid min-w-0 gap-5">
      <fieldset className="min-w-0 rounded-lg border border-border bg-surface p-4 sm:p-6">
        <legend className="px-2 font-display text-xl font-bold">1. Dates &amp; Travelers</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-semibold">Departure
            <Select name="departure" required value={departure} onChange={(event) => setDeparture(event.target.value)}>
              <option value="">Choose a departure</option>
              {departures.map((item) => <option key={item.startsOn} value={item.startsOn} disabled={item.available < travelers}>
                {item.startsOn} · {item.available} {item.available === 1 ? "seat" : "seats"} available
              </option>)}
            </Select>
          </label>
          <label className="grid gap-1 text-sm font-semibold">Number of travelers<Select name="travelers" value={String(travelers)} onChange={(event) => setTravelers(Number(event.target.value))}>
            {[1,2,3,4].map((count) => <option key={count} value={count}>{count}</option>)}
          </Select></label>
        </div>
        {departure && <p className="mt-3 text-sm text-muted-foreground">Estimated return: {tripEnd(departure, trip.days)}.</p>}
        {selected && selected.available < travelers && <p role="status" className="mt-2 text-sm text-destructive">Choose a departure with enough seats for your group.</p>}
      </fieldset>
      <fieldset className="min-w-0 rounded-lg border border-border bg-surface p-4 sm:p-6">
        <legend className="px-2 font-display text-xl font-bold">2. Primary Traveler &amp; Contact Details</legend>
        <div className="grid gap-4">
          <label className="grid gap-1 text-sm font-semibold">Full name<Input name="leadName" defaultValue={defaults.name} required minLength={2} maxLength={100} autoComplete="name" /></label>
          <label className="grid gap-1 text-sm font-semibold">Email address<Input name="leadEmail" type="email" defaultValue={defaults.email} required maxLength={254} autoComplete="email" /></label>
          <label className="grid gap-1 text-sm font-semibold">Phone number<Input name="phone" type="tel" defaultValue={defaults.phone} required minLength={7} maxLength={30} autoComplete="tel" /></label>
          {Array.from({ length: travelers - 1 }, (_, index) => (
            <label key={index} className="grid gap-1 text-sm font-semibold">Traveler {index + 2} full name
              <Input name="guestNames" required minLength={2} maxLength={100} />
            </label>
          ))}
          <label className="grid gap-1 text-sm font-semibold">Rooming notes (optional)
            <textarea name="notes" maxLength={600} rows={4} className="w-full min-w-0 rounded-md border border-input bg-background p-3 text-base md:text-sm" />
          </label>
        </div>
      </fieldset>
      <div className="flex items-start gap-3 rounded-lg border border-border bg-surface p-5 text-sm">
        <input id="booking-terms" className="mt-0.5 size-5 shrink-0 accent-primary" type="checkbox" name="terms" required />
        <div><label htmlFor="booking-terms">I agree to Wanderly&apos;s booking terms.</label>{" "}<Link href="/terms" target="_blank" className="text-primary underline">Read the terms (new tab)</Link></div>
      </div>
    </div>
    <aside className="min-w-0 overflow-hidden rounded-lg border border-border bg-surface shadow-card lg:sticky lg:top-5">
      <AssetImage image={trip.image} sizes="(min-width: 1280px) 385px, (min-width: 1024px) 31vw, 94vw" className="aspect-[2/1] w-full object-cover lg:aspect-video" />
      <div className="grid gap-4 p-4 sm:p-6">
        <div><p className="text-xs uppercase tracking-widest text-primary">Sample Summary</p>
          <h2 className="mt-2 text-2xl font-bold">{trip.title}</h2><p className="text-sm text-muted-foreground">{trip.duration} · {trip.location}</p></div>
        <dl className="grid gap-2 text-sm">
          <div className="flex flex-wrap justify-between gap-x-3"><dt>Base fare ({travelers} × {money(trip.price)})</dt><dd>{money(amounts.basePrice)}</dd></div>
          <div className="flex justify-between"><dt>Sample fees</dt><dd>{money(amounts.fees)}</dd></div>
          <div className="flex justify-between border-t border-border pt-3 font-bold text-primary"><dt>Sample Total</dt><dd>{money(amounts.total)}</dd></div>
        </dl>
        <p className="text-xs text-muted-foreground">This submits a booking request. No payment is charged.</p>
        <Button type="submit" disabled={pending || !selected || selected.available < travelers}>{pending ? "Submitting…" : "Confirm Booking Request"}</Button>
        {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
      </div>
    </aside>
  </form>;
}
