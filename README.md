# Wanderly

A Next.js App Router travel website with public discovery, a journal, customer accounts, wishlists and booking requests. Catalog and editorial content are sample data in `src/config/catalog.ts` and `src/config/home-content.ts`. The site uses the 18 supplied PNGs. Trips without their own supplied cover use the existing photograph of their destination.

## Local setup

Use Node.js 24 LTS with npm for Vercel parity. Copy `.env.example` to `.env.local` and configure a local or isolated PostgreSQL database and a dedicated auth secret. See the [setup guide](SETUP_GUIDE.md) and [environment variable reference](ENVIRONMENT_VARIABLES.md).

```sh
npm install
npm run env:check
npm run db:migrate
npm run db:seed
npm run dev
```

The repository contains two checked-in SQL migrations and an idempotent development seed. Use the demonstration seed with a disposable database. Run production migrations through the separate release process in the [deployment guide](DEPLOYMENT_GUIDE.md).

## Runtime behavior

- Better Auth handles registration, login, logout and sessions. Protected pages and mutations validate the current session. Password recovery needs a verified Resend sender and its private API key from `.env.example`.
- Account profiles, wishlists, booking requests, contact messages and newsletter signups persist in PostgreSQL. Contact messages are stored for operator retrieval. Email forwarding is outside this implementation.
- Checkout reads package prices and departure capacity from PostgreSQL. A successful booking request reserves seats on the seeded departure and records its history. A requester can ask to cancel an eligible trip more than 30 UTC calendar days before departure.
- Optional sandbox payments are simulations with a distinct status and no charge. The app disables them in Production.
- Legal pages are visibly marked as preview copy. Confirm the approved policies, contact details and social URLs before publishing. Optional social links can be configured in `.env.example`.

## Deployment and verification

```sh
npm run typecheck
npm run lint
npm run build
npm test
npx playwright install chromium
npm run test:e2e
npm run analyze -- --output
```

Playwright starts the production build on port 3100. Route tests cover public navigation, search handoff and anonymous redirects. Verify signed-in booking, account and recovery flows against isolated PostgreSQL and test-only email configuration.

The responsive browser suite checks 1440, 1280, 1024, 768, 430, 390, 375 and 360 pixel viewports. It also exercises the mobile drawers, catalog filters, date selection and form validation. Set `WANDERLY_E2E_DB=1` only when the app points to a disposable, migrated and seeded database. Set `BETTER_AUTH_URL=http://localhost:3100` for that run so authentication accepts the Playwright server origin. The opt-in browser suite creates test accounts, a booking, a contact message and a newsletter subscription.

For the database integration test, run migrations against a dedicated disposable database and set `WANDERLY_TEST_DATABASE_URL` for `npm test`.

Vercel runs environment validation before the build. Configure the approved HTTPS domain, separate database credentials, and a verified recovery sender before staging a production build. Production search metadata uses `WANDERLY_SITE_URL`. Preview and private routes carry indexing restrictions. See the [production readiness report](PRODUCTION_READINESS_REPORT.md) for verification status.

[Database schema](DATABASE_SCHEMA.md) · [API documentation](API_DOCUMENTATION.md) · [Authentication](AUTHENTICATION.md) · [Booking flow](BOOKING_FLOW.md)
