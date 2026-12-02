# Wanderly Phase 07 test report

## Command results

| Command | Result | Evidence |
| --- | --- | --- |
| `npm install` | FAILED | npm reported `ENOTFOUND registry.npmjs.org` when resolving the Better Auth adapter. Offline installation reported `ENOTCACHED` for the same adapter. |
| `npm run typecheck` | NOT RUN | The script exited before type-checking because `next typegen` could not start. The TypeScript configuration enables `strict` and `noUncheckedIndexedAccess`. |
| `npm run lint` | NOT RUN | ESLint could not start. |
| `npm run test` | NOT RUN | Vitest could not start. |
| `npm run build` | NOT RUN | Next.js could not start the build. |
| `npm run test:e2e` | NOT RUN | Playwright could not start. Its web server also requires a production build. |
| `npm audit` | NOT RUN | npm returned `ENOLOCK`. This checkout has no `package-lock.json`. Transitive dependency advisories are unverified. |
| `npm run db:check` / `npm run db:migrate` | NOT RUN | Drizzle Kit could not start. No test PostgreSQL connection was configured. |
| `npm run db:seed` | NOT RUN | The script stopped on the missing `@next/env` module before opening a database connection. |

All listed npm invocations exited with code 1. The test, compile, lint and build stages produced no pass or fail results for application code.

## Checks that ran

- TypeScript 6.0.3 parsed **138** TypeScript and TSX files with zero syntax diagnostics. This checks syntax only.
- **30** direct assertions ran against transpiled source with the cached TypeScript and Zod packages. They covered customer return paths, booking totals, booking dates, the cancellation cutoff, rejected booking inputs and shared email validation. These assertions ran outside Vitest.
- Among 30 page and route-handler files, all 11 distinct literal internal `href` targets scanned from JSX resolved to a route in source. Dynamic links and HTTP navigation require browser tests.
- The migration journal lists two SQL files in order. Their `CREATE TABLE` statements reconcile with all **29** Drizzle table names. Source checks located key booking, departure, wishlist and payment constraints. The seed contains six destinations, six packages and three articles. Referenced seed image paths exist. Migration execution and database enforcement still require PostgreSQL.
- All **18** image manifest entries match the dimensions in their PNG headers. Each PNG matched a member of the supplied ZIP by SHA-256.

## Suite coverage

| Suite | Coverage in source | Execution |
| --- | --- | --- |
| Vitest unit | Booking input and quote, shared email validation, catalog sorting and filtering, trip search, environment validation, sandbox payment and safe post-auth redirects. | Pending |
| Vitest PostgreSQL | Stale quotes, concurrent seat reservation, submission replay, cancellation ownership, status history, foreign keys, uniqueness, capacity, rollback and seed reruns. | Pending |
| Playwright public | Homepage, navigation, destination search and details, package search and details, public and auth routes, keyboard skip link, reset headers, responsive behavior and form validation. | Pending |
| Playwright with PostgreSQL | Registration, sign-in and sign-out, wishlist persistence, checkout, receipt, booking history and details, cross-account booking isolation, contact and newsletter persistence. | Pending |

## Reproduction prerequisites

Use the Node version specified in `package.json`, working npm registry access, Playwright Chromium, and a disposable PostgreSQL database. Set `DATABASE_URL` for the app and `WANDERLY_TEST_DATABASE_URL` for database tests. Apply migrations and seed data before running the database-backed suites. For browser customer flows set `WANDERLY_E2E_DB=1`, use `BETTER_AUTH_URL=http://localhost:3100` and supply a local-only auth secret. Build before running `npm run test:e2e`.

[Npm audit](https://docs.npmjs.com/cli/commands/npm-audit) · [Playwright web server](https://playwright.dev/docs/test-webserver)
