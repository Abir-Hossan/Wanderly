# Wanderly deployment on Vercel

## Prepare the release

1. Pass TypeScript, ESLint, Vitest, the production build, and Playwright against a disposable database. Resolve dependency advisories using the reviewed lockfile. Verify the email recovery flow with a test inbox and run a two-account check on booking records.
2. Approve the public destination and package content, operating contact details, privacy notice and booking terms. Give the operator a process for responding to contact messages, bookings and cancellation requests. The current starter content and policies are for demonstration.
3. Import [Abir-Hossan/Wanderly](https://github.com/Abir-Hossan/Wanderly) into the intended Vercel team. Use the repository root, Next.js preset and Node.js 24.x. Keep the checked-in build command and enable Vercel system environment variables. Use an isolated, protected Preview with a stable HTTPS origin for testing authentication. Hold automatic production assignment until the release checks pass. [Project settings](https://vercel.com/docs/project-configuration/project-settings) · [Vercel environments](https://vercel.com/docs/deployments/environments)
4. Provision a managed PostgreSQL service in a region close to the Vercel functions. Neon is one compatible option. Use a pooled TLS connection with a runtime role limited to the data it needs. Give the migration runner a direct TLS connection and separate schema-change privileges where available. Enable backups and rehearse how to restore into an isolated instance. [Neon connection pooling](https://neon.com/docs/connect/connection-pooling)
5. Add the approved hostname to Vercel and use the DNS records shown for that project. Redirect alternate hostnames to the chosen canonical host. Verify the TLS certificate and the HTTP-to-HTTPS redirect. Set `WANDERLY_SITE_URL` and `BETTER_AUTH_URL` to exactly the same HTTPS origin in Production. Verify that password-reset emails link to this host. [Vercel custom domain setup](https://vercel.com/docs/domains/set-up-custom-domain)

## Database changes and promotion

Run `npm run db:check` and rehearse `npm run db:migrate` against a disposable database before the production release. For an existing database, also verify the recorded history against the checked-in journal and rehearse the migration from a schema representative of production using synthetic records. Keep the applied SQL and the `drizzle.wanderly_phase05_migrations` history intact.

Run production migrations once from a controlled release runner, with `DATABASE_MIGRATION_URL` set to the approved target. Take or confirm a recent restore point first. Verify the resulting migration history, indexes and constraints. Use compatible expand-and-contract changes when old and new app builds may briefly overlap. The Vercel build checks environment configuration and builds the app. Migrations run separately.

Load approved catalog, package rates and departures through a reviewed data import before enabling checkout. The development seed includes sample prices and rolling departures. Keep it in disposable environments. Confirm that production database slugs and displayed editorial content agree.

Stage the reviewed production build without switching the public domain. Promote the tested production deployment after migration and release checks pass. Verify the canonical host at HTTPS, `robots.txt`, `sitemap.xml`, account cache headers, error rates, and the protected public-to-checkout flow against approved non-customer test fixtures in staging. On production use read-only smoke checks unless a controlled synthetic write is part of the release plan. A Vercel rollback changes the app deployment. Database rollback needs its own compatible forward fix or restore plan.

[Drizzle migrations](https://orm.drizzle.team/docs/drizzle-kit-migrate) · [Vercel promotion](https://vercel.com/docs/deployments/promoting-a-deployment)

## Performance and monitoring

Review production builds with `npm run analyze -- --output`. Compare the home, catalog, detail and checkout client chunks. Confirm that database drivers, credentials and private server code are absent from browser output, and that the calendar package is deferred. Check hero image delivery and response times on mobile. Next.js optimizes displayed image variants and the original photographs remain in the repository. Public destination and journal detail pages can pre-render at build time. Search and package pages render with request parameters.

Use Lighthouse on the approved preview and collect real-user data after launch under the site's privacy policy. Review mobile and desktop separately. At the 75th percentile, target LCP at or below 2.5 s, INP at or below 200 ms, and CLS at or below 0.1. Keep credentials and customer data out of traces and shared logs. Monitor 5xx responses, database saturation, failed recovery emails, and booking errors.

[Web Vitals](https://web.dev/articles/vitals) · [Next.js package bundling](https://nextjs.org/docs/app/guides/package-bundling) · [Vercel cache headers](https://vercel.com/docs/caching/cache-control-headers)
