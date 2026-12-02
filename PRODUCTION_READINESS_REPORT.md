# Wanderly Phase 08 production readiness report

**Release status: blocked pending build, database, browser and hosting verification.**

The Vercel projects API returned no project for Wanderly in the connected team, by project name or GitHub repository ID. Domain ownership, HTTPS, hosted database connectivity and email delivery have no deployment evidence. This phase prepared the source and runbooks for a Vercel release.

## Application inventory

| Area | Implemented |
| --- | --- |
| Public pages | Homepage, destination listings and details, package listings and details, About, Contact, journal and article pages, FAQ, and draft Terms and Privacy Policy. |
| Customer pages | Sign in, registration, recovery, profile and edit, wishlist, booking history and details, checkout request and confirmation. |
| Database | PostgreSQL with Drizzle and 29 tables across auth and rate limits, profiles, destinations and media, itineraries and packages, departures and bookings, travelers and history, wishlists, reviews, payment and refund records, blog, contact and newsletter. Two checked-in migrations define the baseline and domain changes. |
| Authentication | Better Auth email/password, server sessions, protected routes, sign-out, reset through a configured Resend sender, and session revocation on password reset. Registration currently signs the customer in without a separate email-ownership verification step. |
| Booking | Checkout reads persisted date inventory and prices. The server validates traveler count, recalculates totals, reserves seats transactionally, deduplicates requests, and tracks status history. The customer can review a persisted receipt and request cancellation when eligible. The flow creates booking requests and currently has no live payment provider. |
| Contact and newsletter | Validated forms, database persistence, duplicate handling for newsletter emails, and database-backed rate limits. A release operator needs a process to handle stored submissions. |

## Production changes

- Added route-specific titles and descriptions, canonical URLs, Open Graph cards with supplied images, sitemap and robots routes, and Organization and BlogPosting structured data. The sitemap source includes 22 public URLs. It excludes account routes, checkout, APIs, and the draft legal pages. Preview deployments are marked noindex.
- Added build-time validation for the HTTPS canonical and auth origins, recovery sender configuration, and the disabled production payment simulator. The preflight prints variable names on validation errors.
- Applied private no-store response rules to auth, customer and booking routes and added Vercel CDN no-store directives. Public catalog JSON and availability responses also use no-store.
- Limited Next.js Image optimization to local Wanderly image paths. The original 18 PNGs occupy about 31.3 MiB on disk. Rendered variants use Next.js Image with dimension metadata and sizing hints. Only the homepage hero is explicitly preloaded. Self-hosted variable fonts remain in use.
- Added build-time paths for destination detail and journal article pages. Homepage, filtering and package details continue to handle request-specific inputs server-side. The date picker now loads its calendar component when the popover is rendered. Browser chunk sizes and load timings still need measurements.

## Verification

| Check | Result |
| --- | --- |
| Syntax | 147 source, configuration and test files parsed successfully with cached TypeScript. |
| Direct assertions | 39 passed outside Vitest. They covered production and preview origin rules, configuration validation, payment guards, canonical metadata, sitemap and robots output, and configured header values. |
| Source secret-pattern scan | 150 files scanned. The only root environment file was the placeholder example. Browser bundles and deployment configuration still require review. |
| npm install | Blocked by registry DNS failure. No resolved lockfile was generated. |
| TypeScript, ESLint, Vitest, Next.js build and Playwright | Commands could not start because required npm dependencies were unavailable. |
| Drizzle and environment CLI | Drizzle commands could not start, and the environment command could not import `@next/env`. No production migration was run. |
| Dependency advisories | npm audit could not start without a lockfile. |
| Bundle and Core Web Vitals | Analyzer could not start. No Lighthouse scores, browser timings or real-user measurements are available. |
| Hosted domain and database | No verified production target, approved domain, database or recovery sender was available. |

## Release handoff

[Setup guide](SETUP_GUIDE.md) · [Vercel deployment and migration guide](DEPLOYMENT_GUIDE.md) · [Environment variables](ENVIRONMENT_VARIABLES.md) · [API documentation](API_DOCUMENTATION.md)

Before launch, resolve package installation and commit the reviewed lockfile, run runtime checks using disposable PostgreSQL, and verify recovery and access isolation using synthetic test accounts. Approve the catalog, terms, privacy notice, contact information and operating processes. Stage the tested production build against the intended database and HTTPS domain, then verify headers, redirects and smoke checks before promotion.
