CREATE TABLE rate_limit (
  id text PRIMARY KEY, key text NOT NULL UNIQUE, count integer NOT NULL, last_request bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE action_rate_limits (
  key text PRIMARY KEY, window_start timestamptz NOT NULL, count integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX action_rate_limits_window_idx ON action_rate_limits(window_start);
--> statement-breakpoint
CREATE TABLE destination_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE, name text NOT NULL
);
--> statement-breakpoint
CREATE TABLE destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE, title text NOT NULL,
  region text NOT NULL, category_id uuid NOT NULL REFERENCES destination_categories(id),
  description text NOT NULL, published boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX destinations_region_idx ON destinations(published, region);
--> statement-breakpoint
CREATE INDEX destinations_category_idx ON destinations(category_id);
--> statement-breakpoint
CREATE TABLE destination_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), destination_id uuid NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  path text NOT NULL, alt text NOT NULL, position integer NOT NULL,
  CONSTRAINT destination_images_position_uq UNIQUE(destination_id, position)
);
--> statement-breakpoint
CREATE TABLE packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE, destination_id uuid NOT NULL REFERENCES destinations(id),
  title text NOT NULL, description text NOT NULL, category text NOT NULL, duration_days integer NOT NULL,
  rate_minor numeric(12,0) NOT NULL, fee_minor numeric(12,0) NOT NULL DEFAULT 0, currency text NOT NULL DEFAULT 'USD',
  published boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT packages_rate_check CHECK(rate_minor >= 0 AND fee_minor >= 0 AND currency = 'USD' AND duration_days BETWEEN 1 AND 60)
);
--> statement-breakpoint
CREATE INDEX packages_destination_idx ON packages(destination_id, published);
--> statement-breakpoint
CREATE INDEX packages_catalog_idx ON packages(published, category, rate_minor);
--> statement-breakpoint
CREATE TABLE package_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), package_id uuid NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  path text NOT NULL, alt text NOT NULL, position integer NOT NULL,
  CONSTRAINT package_images_position_uq UNIQUE(package_id, position)
);
--> statement-breakpoint
CREATE TABLE itineraries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), package_id uuid NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  day integer NOT NULL, title text NOT NULL,
  CONSTRAINT itineraries_day_uq UNIQUE(package_id, day), CONSTRAINT itineraries_day_check CHECK(day > 0)
);
--> statement-breakpoint
CREATE TABLE package_inclusions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), package_id uuid NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  position integer NOT NULL, description text NOT NULL,
  CONSTRAINT package_inclusions_position_uq UNIQUE(package_id, position)
);
--> statement-breakpoint
CREATE TABLE package_exclusions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), package_id uuid NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  position integer NOT NULL, description text NOT NULL,
  CONSTRAINT package_exclusions_position_uq UNIQUE(package_id, position)
);
--> statement-breakpoint
CREATE TABLE package_departures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), package_id uuid NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  starts_on date NOT NULL, capacity integer NOT NULL, reserved integer NOT NULL DEFAULT 0, open boolean NOT NULL DEFAULT true,
  CONSTRAINT package_departures_date_uq UNIQUE(package_id, starts_on),
  CONSTRAINT package_departures_capacity_check CHECK(capacity >= 0 AND reserved BETWEEN 0 AND capacity)
);
--> statement-breakpoint
CREATE TABLE blog_categories (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE, name text NOT NULL);
--> statement-breakpoint
CREATE TABLE blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE, category_id uuid NOT NULL REFERENCES blog_categories(id),
  title text NOT NULL, summary text NOT NULL, content text NOT NULL, image_path text NOT NULL,
  published_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX blog_posts_public_idx ON blog_posts(category_id, published_at);
--> statement-breakpoint
CREATE TABLE reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), package_id uuid NOT NULL REFERENCES packages(id),
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE, rating integer NOT NULL, body text NOT NULL,
  published boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT reviews_package_user_uq UNIQUE(package_id,user_id), CONSTRAINT reviews_rating_check CHECK(rating BETWEEN 1 AND 5)
);
--> statement-breakpoint
CREATE INDEX reviews_public_idx ON reviews(package_id,published,created_at);
--> statement-breakpoint
CREATE TABLE wishlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id text NOT NULL UNIQUE REFERENCES "user"(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(), CONSTRAINT wishlists_id_user_uq UNIQUE(id,user_id)
);
--> statement-breakpoint
INSERT INTO wishlists (user_id,created_at) SELECT user_id,min(created_at) FROM wishlist_item GROUP BY user_id;
--> statement-breakpoint
ALTER TABLE wishlist_item ADD COLUMN wishlist_id uuid;
--> statement-breakpoint
UPDATE wishlist_item AS item SET wishlist_id = list.id FROM wishlists AS list WHERE list.user_id = item.user_id;
--> statement-breakpoint
ALTER TABLE wishlist_item ALTER COLUMN wishlist_id SET NOT NULL,
  ADD CONSTRAINT wishlist_item_owner_fk FOREIGN KEY(wishlist_id,user_id) REFERENCES wishlists(id,user_id) ON DELETE CASCADE,
  ADD CONSTRAINT wishlist_item_package_slug_fk FOREIGN KEY(package_slug) REFERENCES packages(slug) NOT VALID;
--> statement-breakpoint
CREATE INDEX wishlist_item_list_idx ON wishlist_item(wishlist_id,created_at);
--> statement-breakpoint
ALTER TABLE booking ADD COLUMN reference uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  ADD COLUMN package_id uuid REFERENCES packages(id), ADD COLUMN departure_id uuid REFERENCES package_departures(id),
  ADD COLUMN request_fingerprint text,
  ADD CONSTRAINT booking_counts_check CHECK(travelers BETWEEN 1 AND 4 AND return_date >= departure) NOT VALID,
  ADD CONSTRAINT booking_totals_check CHECK(base_price >= 0 AND fees >= 0 AND total = base_price + fees) NOT VALID,
  ADD CONSTRAINT booking_status_check CHECK(status IN ('requested','confirmed','cancellation_requested','cancelled')) NOT VALID;
--> statement-breakpoint
CREATE INDEX booking_departure_idx ON booking(departure_id);
--> statement-breakpoint
CREATE TABLE booking_travelers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), booking_id uuid NOT NULL REFERENCES booking(id) ON DELETE CASCADE,
  position integer NOT NULL, name text NOT NULL,
  CONSTRAINT booking_travelers_position_uq UNIQUE(booking_id,position),
  CONSTRAINT booking_travelers_position_check CHECK(position BETWEEN 1 AND 4)
);
--> statement-breakpoint
INSERT INTO booking_travelers (booking_id,position,name) SELECT id,1,lead_name FROM booking;
--> statement-breakpoint
CREATE TABLE booking_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), booking_id uuid NOT NULL REFERENCES booking(id) ON DELETE CASCADE,
  status text NOT NULL, actor_user_id text REFERENCES "user"(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT booking_history_status_check CHECK(status IN ('requested','confirmed','cancellation_requested','cancelled'))
);
--> statement-breakpoint
CREATE INDEX booking_history_order_idx ON booking_status_history(booking_id,created_at);
--> statement-breakpoint
INSERT INTO booking_status_history (booking_id,status,created_at)
SELECT id,status,COALESCE(cancellation_requested_at,created_at) FROM booking
WHERE status IN ('requested','confirmed','cancellation_requested','cancelled');
--> statement-breakpoint
CREATE TABLE payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), booking_id uuid NOT NULL REFERENCES booking(id),
  provider text NOT NULL, mode text NOT NULL, provider_ref text NOT NULL,
  amount_minor numeric(12,0) NOT NULL, currency text NOT NULL, status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(), verified_at timestamptz,
  CONSTRAINT payments_booking_mode_uq UNIQUE(booking_id, mode),
  CONSTRAINT payments_provider_ref_uq UNIQUE(provider, provider_ref),
  CONSTRAINT payments_amount_check CHECK(amount_minor >= 0),
  CONSTRAINT payments_mode_status_check CHECK((mode = 'sandbox' AND status IN ('pending','sandbox_succeeded','failed')) OR (mode = 'live' AND status IN ('pending','succeeded','failed'))),
  CONSTRAINT payments_verified_check CHECK(status NOT IN ('succeeded','sandbox_succeeded') OR verified_at IS NOT NULL)
);
--> statement-breakpoint
CREATE TABLE payment_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), payment_id uuid NOT NULL REFERENCES payments(id),
  provider_event text NOT NULL, kind text NOT NULL, amount_minor numeric(12,0) NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT payment_transactions_event_uq UNIQUE(payment_id,provider_event),
  CONSTRAINT payment_transactions_amount_check CHECK(amount_minor >= 0)
);
--> statement-breakpoint
CREATE TABLE refunds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), payment_id uuid NOT NULL REFERENCES payments(id), provider_ref text,
  amount_minor numeric(12,0) NOT NULL, status text NOT NULL DEFAULT 'requested', created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT refunds_provider_ref_uq UNIQUE(payment_id,provider_ref),
  CONSTRAINT refunds_amount_check CHECK(amount_minor > 0 AND status IN ('requested','pending','succeeded','failed'))
);
--> statement-breakpoint
CREATE INDEX refunds_payment_idx ON refunds(payment_id);
