const dayMs = 86_400_000;
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const BOOKING_TERMS_VERSION = "wanderly-preview-v1";
export const money = (cents: number) => dollars.format(cents / 100);
export const todayUtc = (now = new Date()) => now.toISOString().slice(0, 10);

export function tripEnd(start: string, days: number) {
  return new Date(Date.parse(start) + (days - 1) * dayMs).toISOString().slice(0, 10);
}

export function quoteFor(perPerson: number, feePerPerson: number, travelers: number) {
  const basePrice = perPerson * travelers;
  const fees = feePerPerson * travelers;
  return { basePrice, fees, total: basePrice + fees };
}

export function cancellationCutoff(now = new Date()) {
  return tripEnd(todayUtc(now), 31);
}

export function canRequestCancellation(status: string, departure: string, now = new Date()) {
  return (status === "requested" || status === "confirmed") && departure > cancellationCutoff(now);
}
