"use client";

import { MapPin, Search } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { TripSearch } from "@/features/home/trip-search";

type SearchPanelProps = {
  action: string;
  initialSearch: TripSearch;
  travelerOptions?: readonly number[];
};

export function SearchPanel({ action, initialSearch, travelerOptions = [1, 2, 3, 4] }: Readonly<SearchPanelProps>) {
  const id = useId();
  const [departure, setDeparture] = useState(initialSearch.departure);
  const [returnDate, setReturnDate] = useState(initialSearch.returnDate);

  function changeDeparture(value: string) {
    setDeparture(value);
    if (returnDate && value > returnDate) setReturnDate("");
  }

  return (
    <form action={action} method="get" aria-label="Search trips"
      className="grid min-h-28 grid-cols-2 items-end gap-3 rounded-2xl border border-border bg-surface p-3.5 text-foreground shadow-card sm:p-5 xl:grid-cols-[minmax(0,2.1fr)_repeat(3,minmax(0,1fr))_auto] xl:gap-4 xl:px-6 xl:py-6">
      <div className="col-span-2 grid gap-1 xl:col-span-1">
        <label htmlFor={id + "-destination"} className="text-xs font-semibold">Destination</label>
        <div className="relative">
          <MapPin aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-primary" />
          <Input id={id + "-destination"} name="q" defaultValue={initialSearch.destination} maxLength={100} placeholder="Where would you like to go?" className="ps-9" />
        </div>
      </div>
      <div className="grid min-w-0 gap-1">
        <label id={id + "-departure-label"} htmlFor={id + "-departure"} className="text-xs font-semibold">Departure date</label>
        <DatePicker id={id + "-departure"} labelledBy={id + "-departure-label"} name="departureFrom" value={departure} onChange={changeDeparture} />
      </div>
      <div className="grid min-w-0 gap-1">
        <label id={id + "-return-label"} htmlFor={id + "-return"} className="text-xs font-semibold">Return date</label>
        <DatePicker id={id + "-return"} labelledBy={id + "-return-label"} name="returnBy" min={departure || undefined} value={returnDate} onChange={setReturnDate} />
      </div>
      <div className="grid gap-1">
        <label htmlFor={id + "-travelers"} className="text-xs font-semibold">Travelers</label>
        <Select id={id + "-travelers"} name="travelers" defaultValue={travelerOptions.includes(initialSearch.travelers) ? String(initialSearch.travelers) : undefined}>
          {travelerOptions.map((count) => (
            <option key={count} value={count}>{count} {count === 1 ? "Traveler" : "Travelers"}</option>
          ))}
        </Select>
      </div>
      <Button type="submit" className="min-w-0 px-2 xl:min-w-44">
        <Search aria-hidden="true" className="size-4" />
        Search Trips
      </Button>
    </form>
  );
}
