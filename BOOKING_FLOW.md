# Wanderly booking and sandbox payment flow

1. Sign in and open `/booking/[packageSlug]`. The form loads a published package and open, future departures from PostgreSQL. It shows remaining capacity, a rate breakdown and one name field per traveler.
2. Submission validates the package slug, request UUID, date, party of 1–4, names, contact fields and terms. The guest count must match the number of additional traveler names.
3. A PostgreSQL transaction obtains an advisory lock for the owner/request pair. An identical replay returns the original booking. A reused key with different details is rejected. The owner/request unique constraint protects persisted records independently.
4. The transaction reads the published package, computes base fare and fees in cents and compares the total with the last displayed quote. A mismatch requires reviewing the current price. Checkout never takes the submitted quote as the amount to store.
5. A conditional update reserves seats only on an open departure with enough capacity. Booking, travelers, the initial status event and the reservation commit together. A failure rolls all of them back. The receipt displays a separately generated unique reference.
6. The customer can request cancellation for a requested or confirmed booking more than 30 UTC calendar days before departure. The owner check, status gate and history append are transactional. A request is awaiting resolution and keeps its seats allocated.

## Payments

Set `WANDERLY_ENABLE_SANDBOX_PAYMENTS=true` only in a controlled demo or test environment. The owner can explicitly run a simulation from booking details or confirmation. The provider abstraction creates a server-side reference and verifies it against the booking ID, currency and amount. The transaction records at most one sandbox payment and verification event per booking.

The mode is `sandbox` and the stored status is `sandbox_succeeded`. It collects no money, accepts no card details and leaves the booking status as it was. The database distinguishes live states and requires a verification timestamp for success. A real provider, its country availability, signed event verification, reconciliation, and refund processing need separate configuration and implementation.

## Testing

`npm test` includes validation, quote and sandbox verification cases. To run the PostgreSQL integration test, migrate a dedicated disposable database and set `WANDERLY_TEST_DATABASE_URL` before testing. It presents concurrent requests for a nearly full departure, checks the reservation count, replays an idempotency key, and verifies ownership and cancellation history.

[PostgreSQL locking](https://www.postgresql.org/docs/current/explicit-locking.html) · [Drizzle transactions](https://orm.drizzle.team/docs/transactions)
