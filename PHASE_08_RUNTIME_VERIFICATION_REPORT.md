# Wanderly Phase 08 runtime verification and release audit

**Release decision: hold. Phase 08 runtime verification is incomplete.**

The audit used the Phase 08 files in the working directory. GitHub's `main` was independently verified at `3e6f6d9`. The connected Vercel team returned no project linked to the Wanderly repository. This audit made no code, database, or Git history changes.

## Executed checks

| Check | Result | Evidence |
| --- | --- | --- |
| Node.js and npm | Passed | Node.js `v26.13.1` matches the repository's engine range. npm reported `12.2.3`. |
| Environment and dependency inventory | Executed | The workspace has `.env.example` only. The database, auth, recovery, and canonical site environment variables were absent. Neither `node_modules` nor `package-lock.json` was present. |
| `npm install` | Failed | npm returned `ENOTFOUND` for `registry.npmjs.org`. The offline retry returned `ENOTCACHED` for `@better-auth/drizzle-adapter`. |
| `npm run dev` | Blocked | The script exited with code 1 because `next` could not start. There were no application startup logs. Terminal HTTP probes for ports 3000 and 3100 returned `EACCES`. |
| `npm run env:check` and `npm run build:vercel` | Blocked | Both stopped before environment validation because `@next/env` was unavailable. |
| `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build` | Blocked | Next.js, ESLint and Vitest could not start. No strict typecheck, lint, test or build result was produced. |
| `npm run test:e2e` | Blocked | The Playwright binary was unavailable. Browser rendering and console behavior remain unobserved. |
| Database connection, `npm run db:check`, `npm run db:migrate` and `npm run db:seed` | Blocked | A disposable database URL was unavailable. Docker Desktop had no reachable daemon, and the startup attempt failed on its launcher registry entries. Drizzle Kit was unavailable, and the seed stopped at its `@next/env` import. No data or schema changes were applied. |
| `npm run analyze -- --output` | Blocked | Next.js could not start. There are no browser bundle or performance measurements. |
| `npm audit` | Blocked | npm returned `ENOLOCK`. Dependency advisories remain unverified. |

## Checks that passed independently

- Parsed 147 source, test, and configuration files with cached TypeScript. This was syntax parsing.
- Ran 65 direct Node assertions outside Vitest against transpiled project modules and synthetic inputs. They covered environment validation, production and preview policies, SEO and headers configuration, booking inputs and totals, cancellation timing, safe post-auth redirects, and sandbox signatures.
- Executed the sandbox provider's signing and verification functions with synthetic booking data. It verified the original amount and currency and rejected verification when the booking, amount, or currency differed. Production disabled the sandbox action in the environment guard. No financial transaction or database payment update occurred.
- Reconciled two ordered migration files with 29 Drizzle table declarations. Located source constraints for departure capacity and uniqueness, wishlist ownership, booking totals, and verified payment status. PostgreSQL enforcement remains unverified.
- Inspected 24 page files and six HTTP handlers. The route inventory contains no admin or staff routes and no external payment callback or webhook handler. All 18 original PNG assets match the supplied archive by SHA-256.
- Scanned 150 source, configuration and test files for credential patterns and private environment variables with a public prefix. The scan produced no hits. A build is required to inspect emitted browser bundles, and a configured deployment is required to audit hosted secrets and headers.

## Route and workflow verification still pending

| Area | Routes or behavior to exercise in a running application |
| --- | --- |
| Public pages | Homepage, destination and package listings and details, About, Contact, Blog and articles, FAQ, Privacy Policy, and Terms. Check navigation, image loading, responsive layouts, filtering, pagination, validation, and loading, empty, error and missing-route views. |
| Authentication | Registration, login, legacy sign-in redirect, password reset, session persistence after reload, logout, and rejected access to protected routes. Check real cookie attributes on the hosted HTTPS preview and recovery with a controlled inbox. |
| Customer pages | Profile view and edit, wishlist changes and reload, booking history and details. Use two synthetic customer accounts to confirm a booking appears only for its owner. |
| Booking | Package checkout and confirmation. Verify validation, server quote from persisted prices, seat reservation, duplicate requests, cancellation, ownership and persisted receipts. |
| Payment | Enable only the configured simulator in an isolated test environment. Verify the signed result is persisted as `sandbox_succeeded`, repeated submissions do not duplicate events, and access stays scoped to the owner. External callback testing is not applicable to this version. A future provider must pass its own signature and replay checks before live use. |
| Hosted behavior | Verify canonical URLs, robots and sitemap, shared-cache exclusion for sensitive routes, private error responses, rate-limit behavior behind Vercel, database TLS, and operational logs. Review mobile performance after a production build. |

## Security review and release conditions

Source review traced customer requests through Better Auth's server session check and owner-scoped queries. Booking writes recalculate fare and fees from database records and reserve capacity inside a transaction. Public submission limits and Better Auth rate limits use PostgreSQL. The source retains no-store rules on customer and auth routes, generic application errors, and a no-referrer rule on password reset. Runtime evidence is still required for identity, isolation, storage, headers, and rate limit behavior.

The audit found infrastructure blockers before the application could boot. It produced no reproducible application exception to resolve. To close the release gate, use a runner that can resolve npm packages and a disposable PostgreSQL target with synthetic records. Install dependencies, review the resulting lockfile, and rerun the existing commands. Validate the whole booking and sandbox flow and verify the production-preflight settings on a protected preview. Approve the catalog, legal text, contact details, and operating processes before assigning the production domain.

[Setup guide](SETUP_GUIDE.md) · [Deployment guide](DEPLOYMENT_GUIDE.md) · [Production readiness report](PRODUCTION_READINESS_REPORT.md) · [Next.js data security](https://nextjs.org/docs/app/guides/data-security) · [Drizzle migrations](https://orm.drizzle.team/docs/drizzle-kit-migrate) · [Vercel cache control](https://vercel.com/docs/caching/cache-control-headers)

## Release-gate recovery attempt

**Release decision: HOLD.** The user selected local-only verification after the source transfer was rejected. No Wanderly files, environment values, or customer data were sent to the hosted runner. The temporary runner contained only public tooling and two empty disposable PostgreSQL databases. It was deleted, and a subsequent lookup returned HTTP 404. Vercel may retain its default `sandbox-desktops` project. No production deployment was created. Only this report was updated.

### Runtime and dependency requirements

The checkout requires Node.js matching `^24.0.0 || ^26.0.0`, a working npm registry connection, all direct and transitive dependencies, a Playwright Chromium installation matching `@playwright/test`, and disposable PostgreSQL connections. Windows reported Node.js `v26.13.1` and npm `12.2.3`. The filesystem inventory found **all 39 direct dependencies missing**. The [manifest](package.json) lists every direct package and version constraint. In particular, the check runners need Next.js and `@next/env` 16.4.6, TypeScript 6.0.3, ESLint 9.39.5, Vitest 5.1.2, Playwright 1.64.1, and Drizzle Kit 0.31.11. Better Auth and its Drizzle adapter are pinned to 1.7.29. No npm lockfile or shrinkwrap was present, so the attempted install used `npm install`. Once a successfully resolved lockfile is reviewed, `npm ci` can reproduce the install.

### Recovery evidence

| Check or exact command | Environment | Status | Actual result and next requirement |
| --- | --- | --- | --- |
| `node -v`, `npm.cmd -v`, package manifest and `node_modules` inventory | Local Windows workspace | PASS | Node and npm versions identified. Found 39 direct packages and 39 missing package manifests. A dependency install is required. |
| `npm.cmd ping --registry https://registry.npmjs.org --fetch-retries=0 --fetch-timeout=7000` | Local Windows workspace | FAIL | `ENOTFOUND registry.npmjs.org`. The workspace exposes a network-disabled indicator. Use normal local PowerShell with npm access. |
| `npm.cmd install --fetch-retries=0 --fetch-timeout=7000 --no-fund --no-audit` | Local Windows workspace | BLOCKED | Exit 1 while resolving `@better-auth/drizzle-adapter`, with the same DNS error. The earlier offline attempt returned `ENOTCACHED`. No lockfile or installed dependencies resulted. |
| `docker info`, `wsl.exe --list --quiet`, and PostgreSQL tool and variable presence checks | Local Windows workspace | BLOCKED | Docker's Linux engine pipe was missing. WSL returned `Wsl/E_ACCESSDENIED`. No PostgreSQL URL or native PostgreSQL executable was available. Start an available local PostgreSQL instance or use a disposable local Docker database. |
| `npm ping --registry https://registry.npmjs.org`; `npm view next@16.4.6 version`; `npm view vitest@5.1.2 version`; `npm view @better-auth/drizzle-adapter@1.7.29 version` | Temporary Ubuntu tooling runner | PASS | Node `v24.22.3`, npm `11.19.1`, registry PONG, and all three pinned versions resolved. This checked public tooling only. |
| `npx --yes --package=@playwright/test@1.64.1 playwright install --with-deps chromium` | Temporary Ubuntu tooling runner | PASS | Chromium and Chromium Headless Shell build 1248 downloaded. Browser tests were not run there. |
| `pg_isready -h 127.0.0.1 -p 5432`; `psql "$DATABASE_URL" -X -Atc "SELECT current_database(), current_user, current_setting('server_version');"`; `psql "$WANDERLY_TEST_DATABASE_URL" -X -Atc 'SELECT current_database(), current_user, 1;'` | Temporary Ubuntu tooling runner | PASS | PostgreSQL 18.6 accepted connections and the synthetic role could query both blank databases. Wanderly migrations and persistence were not tested there. |
| `git clone --quiet https://github.com/Abir-Hossan/Wanderly.git /tmp/wanderly-phase08-audit` | Temporary Ubuntu tooling runner | BLOCKED | Automatic approval review rejected the clone as a potential transfer of private source or configuration to an external destination. The user selected local-only verification. No checkout or upload occurred. |
| `npm.cmd run env:check`, `npm.cmd run dev` | Local Windows workspace | BLOCKED | Both exited 1. The environment checker could not import `@next/env`, and startup could not find `next`. |
| `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run test`, `npm.cmd run build`, `npm.cmd run test:e2e` | Local Windows workspace | BLOCKED | Every command exited 1 before the check began. Next.js, ESLint, Vitest or Playwright was missing. |
| `npm.cmd run db:check` and `npm.cmd run db:migrate` | Local Windows workspace | BLOCKED | Both exited 1 because Drizzle Kit was missing. No application database was migrated. The local seed and schema checks still need a disposable database. |
| `e2e/customer-database.spec.ts` with the opt-in database setting | Application browser gate | NOT VERIFIED | No app boot. Still requires two synthetic users, sign-in and separate sessions, a persisted booking, and verified denial of another customer's receipt or detail view. |
| `src/features/booking/booking.database.test.ts` | Application database gate | NOT VERIFIED | No app dependencies or migrated local database. Still requires persisted price, stale quote rejection, non-owner cancellation denial, a single capacity update across replays, and constraints and rollback. |
| `src/features/payments/provider.test.ts` and a synthetic booking through the sandbox action | Application payment gate | NOT VERIFIED | Previous direct signature assertions remain supplemental. Still requires Vitest, a persisted `sandbox_succeeded` row, one verification event after replay, and owner-scoped access. The repository has no external payment webhook. |
| Dependency advisory scan | Local Windows workspace | BLOCKED | The previous `npm audit` returned `ENOLOCK`. Review the resolved lockfile and run the audit on the local install. |

### Local continuation

Use ordinary Windows PowerShell in the Phase 08 workspace and confirm `npm.cmd ping --registry https://registry.npmjs.org` and `docker info` or an equivalent native PostgreSQL health check. Then install dependencies, configure local-only database and auth settings from the [environment reference](ENVIRONMENT_VARIABLES.md), apply migrations and seed only the disposable test database, and follow the [setup guide](SETUP_GUIDE.md). Point `WANDERLY_TEST_DATABASE_URL` at a disposable migrated database for Vitest. Set `WANDERLY_E2E_DB=1` and use the Playwright origin at `http://localhost:3100` with a separate test auth secret for the browser suite. Run the payment simulator in local development with its explicit sandbox flag and synthetic fixtures. Leave production on hold until all application-level gates have recorded results.

[Npm clean install](https://docs.npmjs.com/cli/npm-ci/) · [Environment reference](ENVIRONMENT_VARIABLES.md)
