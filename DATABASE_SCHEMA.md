# Wanderly database schema

PostgreSQL 14+ with Drizzle ORM. New domain entities use UUIDs. Better Auth uses its existing text IDs and model names. Audit dates use UTC-backed `timestamptz`. Travel dates are date-only UTC calendar days for this sample catalog.

| Module | Physical tables | Integrity |
| --- | --- | --- |
| Identity | `user`, `session`, `account`, `verification`, `rate_limit` | Better Auth model names, unique emails and session tokens, indexed session/account user IDs and verification identifiers, unique rate-limit key |
| Profiles | `customer_profile` | One profile per user |
| Destinations | `destinations`, `destination_images`, `destination_categories` | Unique slugs, category foreign key and index, unique image position |
| Packages | `packages`, `package_images`, `itineraries`, `package_inclusions`, `package_exclusions`, `package_departures` | Destination foreign key, unique slugs, ordered children, date per package unique, capacity bounded |
| Bookings | `booking`, `booking_travelers`, `booking_status_history` | Owner foreign key and index, unique reference and owner/request key, one traveler per position, ordered status history |
| Payments | `payments`, `payment_transactions`, `refunds` | Booking and payment foreign keys, separate modes, unique provider references and event keys, positive refunds |
| Reviews | `reviews` | Package and user foreign keys, unique user/package pair, rating 1–5, publication index |
| Wishlist | `wishlists`, `wishlist_item` | One list per owner, composite ownership foreign key, unique owner/package pair |
| Editorial | `blog_posts`, `blog_categories` | Unique slugs, category foreign key, publication index |
| Contact | `contact_message`, `newsletter_subscription` | Existing names retained; newsletter email is a normalized unique key |
| Action throttling | `action_rate_limits` | Unique hashed subject/scope key, indexed window for retention cleanup |

Package rates and payment amounts use `numeric(12,0)` in whole USD cents. Booking snapshots preserve the Phase 04 integer-cent columns and reject totals above their range. PostgreSQL enforces nonnegative amounts, booking total consistency, capacity and allowable statuses. The catalog uses USD as its only configured currency. Payment records carry a currency and separate sandbox/live mode.

## Migrations and seeds

1. Configure a dedicated development database through `DATABASE_URL`. Use `DATABASE_MIGRATION_URL` for a separate migration or non-pooled endpoint if required.
2. Run `npm run db:migrate`. The Drizzle journal applies `0000_phase04_baseline.sql` and `0001_phase05_domain.sql` in that order, using `drizzle.wanderly_phase05_migrations`.
3. Run `npm run db:seed` on development or test data. It inserts six destinations, six packages, their related records, three blog posts and weekly sample departures for the next 12 weeks. Reruns preserve existing catalog values and seat reservations.
4. Use `npm run db:generate -- --name <name>` for the next custom SQL migration. Keep the SQL and Drizzle definitions aligned. `npm run db:check` checks migration metadata. The SQL-first journal is the migration authority.

The baseline supports a fresh database or an unmodified Phase 04 schema. The upgrade keeps existing physical names and primary keys, adds booking references, creates a wishlist header for each existing owner, and records the lead traveler and current status for older bookings. Historical guest names, prior transitions and capacity holds require original data. Existing unmatched wishlist slugs are retained through a `NOT VALID` foreign key that still checks new writes. Test the upgrade on a backup or staging copy before using it against real customer data. Periodically prune expired rate-limit rows under an approved retention schedule.

[Drizzle migrations](https://orm.drizzle.team/docs/migrations) · [Drizzle configuration](https://orm.drizzle.team/docs/drizzle-config-file)
