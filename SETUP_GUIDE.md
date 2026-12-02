# Wanderly setup

## Local app

Use Node.js 24 LTS for parity with Vercel. Install PostgreSQL locally or obtain an isolated development database. In a fresh clone, copy `.env.example` to `.env.local` and fill the required variables from [Environment variables](ENVIRONMENT_VARIABLES.md). Keep the app and migration credentials separate when the provider supports separate roles.

```sh
npm install
npm run env:check
npm run db:check
npm run db:migrate
npm run db:seed
npm run dev
```

Use the local server at [localhost:3000](http://localhost:3000). The seed contains demonstration destinations, journeys, articles and rolling departures. Use it only on a local or disposable test database. The auth secret can be generated locally with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`. Copy the result directly into your local configuration.

## Quality checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run analyze -- --output
```

Review and commit the generated npm lockfile after a successful dependency resolution. Once it is available, use `npm ci` on release runners and run `npm audit` against that resolved dependency tree. The analyzer writes a local report under `.next/diagnostics/analyze`.

- Vitest database cases require `WANDERLY_TEST_DATABASE_URL` pointing at a disposable migrated database.
- Playwright starts the production build on port 3100. For customer flows, configure a disposable migrated and seeded `DATABASE_URL`, set `WANDERLY_E2E_DB=1`, and set `BETTER_AUTH_URL=http://localhost:3100` with a dedicated test secret. Use synthetic traveler details and a test sender or inbox.
- To exercise production-style SEO locally, set a test HTTPS `WANDERLY_SITE_URL` in the shell before both `npm run build` and `npm run test:e2e`. Leave `VERCEL_ENV` unset for this local test. A normal local run without the site origin tests the non-indexing behavior instead.

[Next.js bundle analysis](https://nextjs.org/docs/app/guides/package-bundling) · [Playwright web server](https://playwright.dev/docs/test-webserver)
