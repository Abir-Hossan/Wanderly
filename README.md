# Wanderly

A Next.js App Router travel website with public discovery, a journal, customer accounts, wishlists and booking requests. Catalog and editorial content are sample data in `src/config/catalog.ts` and `src/config/home-content.ts`. The site uses the 18 supplied PNGs. Trips without their own supplied cover use the existing photograph of their destination.

## Local setup

Use Node.js 24 LTS or Node.js 26 with npm. Copy `.env.example` to `.env.local`. Use a local or isolated PostgreSQL database and generate a private auth secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`.

```sh
npm install
npm run env:check
npm run db:generate
npm run db:check
npm run db:migrate
npm run dev
```

Drizzle generates SQL from `src/lib/db/schema.ts`. Review the migration before applying it. Set `DATABASE_MIGRATION_URL` if the database provider requires a separate migration endpoint. Database credentials and auth secrets stay server-side.

## Runtime behavior

- Better Auth handles registration, login, logout and sessions. Protected pages and mutations validate the current session. Password recovery needs a verified Resend sender and its private API key from `.env.example`.
- Account profiles, wishlists, booking requests, contact messages and newsletter signups persist in PostgreSQL. Contact messages are stored for operator retrieval. Email forwarding is outside this implementation.
- Booking prices are computed server-side from the sample catalog. Selected dates record preferences. The app records a booking request and does not charge a payment or allocate live inventory. A requester can ask to cancel an eligible trip more than 30 UTC calendar days before departure.
- Legal pages are visibly marked as preview copy. Confirm the approved policies, contact details and social URLs before publishing. Optional social links can be configured in `.env.example`.

## Verification

```sh
npm run typecheck
npm run lint
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production build on port 3100. Route tests cover public navigation, search handoff and anonymous redirects. Verify signed-in booking, account and recovery flows against isolated PostgreSQL and test-only email configuration.
