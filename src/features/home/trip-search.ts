import { homePackages } from "@/config/home-content";

export type HomeSearchParams = Record<string, string | string[] | undefined>;

export type TripSearch = {
  destination: string;
  departure: string;
  returnDate: string;
  travelers: number;
  submitted: boolean;
  invalidRange: boolean;
  windowDays?: number;
};

export function singleParam(value: HomeSearchParams[string]) {
  return typeof value === "string" ? value : "";
}

function dateParam(value: HomeSearchParams[string]) {
  const text = singleParam(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return "";
  const date = new Date(`${text}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(text) ? text : "";
}

export function parseTripSearch(params: HomeSearchParams): TripSearch {
  const destination = singleParam(params.q).trim().slice(0, 100);
  const departure = dateParam(params.departureFrom);
  const returnDate = dateParam(params.returnBy);
  const submitted = Boolean(destination || params.departureFrom || params.returnBy || params.travelers);
  const partySize = Number(singleParam(params.travelers));
  const travelers = Number.isInteger(partySize) && partySize >= 1 && partySize <= 4 ? partySize : 2;
  const windowDays = departure && returnDate
    ? (Date.parse(returnDate) - Date.parse(departure)) / 86_400_000 + 1
    : undefined;
  const invalidRange = Boolean((params.departureFrom && !departure) || (params.returnBy && !returnDate)
    || (windowDays !== undefined && windowDays <= 0));

  return { destination, departure, returnDate, travelers, submitted, invalidRange, windowDays };
}

export function selectFeaturedTrips(search: TripSearch) {
  if (search.invalidRange) return [];

  const terms = search.destination.toLowerCase().split(/\s+/).filter(Boolean);

  return homePackages.filter(({ title, location, days }) => {
    const label = `${title} ${location}`.toLowerCase();
    return terms.every((term) => label.includes(term)) && (search.windowDays === undefined || days <= search.windowDays);
  });
}

export function tripSearchParams(search: TripSearch) {
  const params = new URLSearchParams();
  if (search.destination) params.set("q", search.destination);
  if (search.departure) params.set("departureFrom", search.departure);
  if (search.returnDate) params.set("returnBy", search.returnDate);
  if (search.submitted) params.set("travelers", String(search.travelers));
  return params;
}
