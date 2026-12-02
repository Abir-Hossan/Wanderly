# Wanderly API documentation

Next.js Route Handlers and Server Actions are the server boundary. Private model access and credentials stay in server modules.

## Public GET routes

| Path | Input | Output |
| --- | --- | --- |
| `/api/destinations` | Optional `page`, `limit` | Published destinations and category names |
| `/api/packages` | Optional `page`, `limit` | Published packages at published destinations with rates and fees in decimal-string cents |
| `/api/packages/[slug]/availability` | Lowercase hyphenated slug | Open date-only departures and available seat counts |
| `/api/packages/[slug]/reviews` | Slug, optional `page`, `limit` | Published ratings, text and dates; excludes reviewer identity |
| `/api/blog` | Optional `page`, `limit` | Published post summaries and category names |

Lists return `{ items, page, limit, hasMore }`. Pages start at 1. The limit defaults to 20 and is capped at 50. Availability returns `{ departures: [{ startsOn, available }] }`. These JSON handlers use `Cache-Control: no-store`. An absent or unpublished package returns 404. Invalid slugs or pagination return 400. Database failures return a generic 503 response.

The existing public pages can use predefined display content. The API and checkout read the database. A visible sample card is not a departure or price guarantee.

## Customer actions

| Action | Authorization and behavior |
| --- | --- |
| Update profile | Session owner, validated name/contact fields and update preferences |
| Save or remove package | Session owner, validated slug and intent; save requires a published record; repeat saves are idempotent |
| Request booking | Session owner, validates dates, party, acceptance and request key; rechecks package and capacity; redirects to confirmation |
| Request cancellation | Booking owner, allowed status and date cutoff; writes a status-history event |
| Simulate sandbox payment | Booking owner and explicit opt-in in a supported test environment. The server verifies the simulation and records a separate sandbox status. Production disables this action. |
| Contact and newsletter | Validated public forms with honeypots and database-backed throttling; newsletter deduplicates email |

Better Auth serves its supported endpoints under `/api/auth/[...all]`. The app does not add public endpoints for customer records, verified payment overrides, refunds, or administrative operations. Server Actions use same-origin checks from Next.js and return safe feedback. Customer writes are rate-limited by account; public forms use a Vercel client address or shared source bucket and a normalized email bucket. Rate keys are HMAC-hashed.

Auth, profile, wishlist, booking history and checkout responses use private no-store caching, with an explicit no-store directive for Vercel's CDN. Password reset also sends `Referrer-Policy: no-referrer`. Public API requests remain independent of the current customer session. See the [environment variable reference](ENVIRONMENT_VARIABLES.md) for hosted auth and recovery configuration.

[Next.js data security](https://nextjs.org/docs/app/guides/data-security) · [Vercel request headers](https://vercel.com/docs/headers/request-headers)
