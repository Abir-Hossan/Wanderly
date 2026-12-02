# Wanderly Phase 07 security audit

This review covers source and configuration. Production headers, cookies, cache behavior, reset delivery, dependency advisories, and account isolation in a running environment remain open.

| Area | Evidence reviewed | Outcome |
| --- | --- | --- |
| Authentication | Better Auth resolves and validates sessions server-side. Protected customer pages obtain the customer from server session handling. The booking, profile and wishlist actions require an authenticated customer. | Source reviewed. Registration, sign-in, sign-out and recovery delivery await runtime checks. |
| Customer data isolation | Profile and wishlist queries scope by customer ID. Booking record queries match both booking ID and authenticated owner before fetching traveler names and history. Cancellation and sandbox payment use owner-scoped booking records. | Source reviewed. Playwright cases cover separate accounts and direct navigation to receipt and booking details. |
| Input and errors | Booking inputs use Zod, including party count, ISO dates, integer amounts, consent and traveler names. Public form and authentication errors are handled without returning exception details. | Source reviewed. Selected booking cases passed direct assertions. |
| Booking integrity | The service reads the persisted price, computes totals on the server, verifies published departures, and changes capacity and history in a transaction. Idempotent requests are keyed by customer and submission ID. | Source reviewed. Database concurrency, request replay, and rollback await integration tests. |
| Rate limiting | Better Auth uses database-backed counters. Public form actions have server-side database rate limits. | Source reviewed. Behavior behind a production proxy and under concurrent requests remains open. |
| Secrets | A credential-pattern and private `NEXT_PUBLIC_` variable scan covered 137 source, script, browser-spec and environment-example files. The only root environment file was `.env.example`, with placeholders. Local environment files are covered by ignore rules. | Local scan passed. Git history and emitted browser bundles were unavailable. |
| Payments | The provider is an opt-in sandbox implementation and distinguishes simulated success from live payment. Booking records do not collect card or CVV data. | Sandbox reviewed in source. Live processing is outside this implementation. |

## Changes

- Restricted post-auth return paths to normalized same-origin application paths. Authentication routes, malformed escaping, control characters and ambiguous slashes fall back to the profile.
- Added `nosniff`, frame denial and a cross-origin referrer policy. Set password reset to `no-referrer` with `private, no-store` in the HTTP configuration as well as its existing HTML referrer metadata. Added a Playwright check for emitted headers.
- Kept the missing-resource response generic for unowned booking IDs. Added browser assertions for booking history, receipt and detail access using two independent customer sessions.

## Remaining security verification

A successful build is required to inspect the client output. A running app and a disposable database are required to verify session cookies and revocation, ownership and rate limits, password recovery, customer-response caching, and booking transaction behavior. A configured test email sender is required to validate recovery delivery. Run the dependency advisory scan against a resolved lockfile before release.

[Next.js data security](https://nextjs.org/docs/app/guides/data-security) · [Next.js response headers](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers) · [OWASP IDOR prevention](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html)
