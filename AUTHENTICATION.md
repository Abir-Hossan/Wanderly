# Wanderly authentication

Better Auth handles email/password registration, login, logout, cookie sessions and password recovery. Its supported `user`, `session`, `account` and `verification` tables retain their Phase 04 names. The Drizzle adapter maps its `rateLimit` model to `rate_limit` when database rate limiting is enabled.

## Configuration

- Set `BETTER_AUTH_URL` to the exact application origin. Use HTTPS for deployments.
- Set a unique random `BETTER_AUTH_SECRET` of at least 32 characters and provide `DATABASE_URL`. Keep these and any email-provider credentials server-only.
- Apply migrations before using accounts. The database-backed auth limiter is enabled in development and production. Sessions expire after seven days and refresh at most once a day under the configured policy.
- For password reset mail, set `RESEND_API_KEY` and `WANDERLY_EMAIL_FROM` for a verified sender. Reset links route to `/reset-password`. Responses avoid identifying registered addresses. Delivery failures are logged generically; password reset revokes existing sessions.
- Email verification is a separate feature. Registration in this implementation signs in the new account.

Customer pages and mutating actions fetch a verified Better Auth session. The cookie presence check only skips DB work for guests. Booking reads and changes constrain the query by the current user's ID and the row ID. Wishlist reads and writes are tied to the owner's list. Unauthenticated users are redirected to `/login` with a validated application-relative return path.

[Better Auth email/password](https://better-auth.com/docs/authentication/email-password) · [Better Auth rate limiting](https://better-auth.com/docs/concepts/rate-limit)
