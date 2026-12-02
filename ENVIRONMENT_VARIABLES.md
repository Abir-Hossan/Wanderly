# Wanderly environment variables

Copy `.env.example` to `.env.local` for local work. Set hosted values directly in the Vercel project, scoped to the intended environment. Use separate secrets, database credentials and data for Production and Preview. Keep local environment files and private keys out of Git. None of the current private environment values need a `NEXT_PUBLIC_` prefix.

| Variable | Where it is used | Configuration |
| --- | --- | --- |
| `DATABASE_URL` | App runtime, required | PostgreSQL connection URL with the runtime role. Use the provider's pooled TLS connection when hosted. |
| `DATABASE_MIGRATION_URL` | Release runner and local tooling, optional | Direct PostgreSQL connection with migration privileges. Drizzle falls back to `DATABASE_URL` when absent. Leave this value off the hosted runtime when the release runner applies migrations. |
| `BETTER_AUTH_URL` | App runtime, required | Origin only, with no path or trailing slash. Use `http://localhost:3000` locally and the stable HTTPS origin in Preview. In Production it must match `WANDERLY_SITE_URL`. |
| `BETTER_AUTH_SECRET` | App runtime, required | Private random secret with at least 32 characters. Use different values across environments. Rotation may invalidate sessions and rate-limit keys. |
| `WANDERLY_SITE_URL` | Build and runtime, required in Vercel Production | Approved canonical HTTPS origin. Powers public canonical URLs, social metadata, the sitemap and robots rules. Leave unset in development. Preview indexing stays disabled even if this value is present. |
| `RESEND_API_KEY` | Password recovery, required in Vercel Production | Private API key scoped to the verified sending domain when available. In other environments configure it together with the sender or omit both. |
| `WANDERLY_EMAIL_FROM` | Password recovery, required in Vercel Production | Verified sender mailbox or display name and mailbox. Check the sender domain and recovery email delivery before release. |
| `WANDERLY_ENABLE_SANDBOX_PAYMENTS` | Sandbox-only simulations, optional | Set `true` only in a controlled Vercel Preview or local development. Production rejects this setting, and the runtime gate disables simulation there. |
| `WANDERLY_INSTAGRAM_URL`, `WANDERLY_PINTEREST_URL`, `WANDERLY_YOUTUBE_URL` | Optional public footer links | Use approved HTTPS or application-relative links. |
| `WANDERLY_TEST_DATABASE_URL` | Vitest PostgreSQL suite only | Disposable migrated PostgreSQL database using synthetic fixtures. |
| `WANDERLY_E2E_DB` | Playwright runner only | Set `1` to run the opt-in database-backed browser cases. Configure the app's disposable database separately with `DATABASE_URL`. |
| `VERCEL_ENV`, `VERCEL` | Vercel system variables | Enable system variables in the project. The former selects release policy. The latter identifies the hosting environment for rate-limit IP handling. |

Run `npm run env:check` locally. The declared Vercel build runs `npm run env:check -- --vercel` before building and reports variable names when validation fails. It checks configuration shape. Database connectivity, verified TLS, email delivery, and production secrets must still be tested separately. Changes in Vercel environment values apply to new deployments.

[Vercel environment variables](https://vercel.com/docs/environment-variables) · [Sensitive variables](https://vercel.com/docs/environment-variables/sensitive-environment-variables) · [Better Auth configuration](https://better-auth.com/docs/reference/options)
