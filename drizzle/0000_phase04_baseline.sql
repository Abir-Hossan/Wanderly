CREATE TABLE IF NOT EXISTS "user" (
  id text PRIMARY KEY, name text NOT NULL, email text NOT NULL UNIQUE,
  email_verified boolean NOT NULL DEFAULT false, image text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "session" (
  id text PRIMARY KEY, expires_at timestamptz NOT NULL, token text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
  ip_address text, user_agent text, user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS session_user_id_idx ON "session"(user_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS account (
  id text PRIMARY KEY, account_id text NOT NULL, provider_id text NOT NULL,
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  access_token text, refresh_token text, id_token text, access_token_expires_at timestamptz,
  refresh_token_expires_at timestamptz, scope text, password text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS account_user_id_idx ON account(user_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS verification (
  id text PRIMARY KEY, identifier text NOT NULL, value text NOT NULL, expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS verification_identifier_idx ON verification(identifier);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS customer_profile (
  user_id text PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  phone text NOT NULL DEFAULT '', country text NOT NULL DEFAULT '', travel_updates boolean NOT NULL DEFAULT false
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS wishlist_item (
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE, package_slug text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (user_id, package_slug)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS booking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id text NOT NULL REFERENCES "user"(id), request_key uuid NOT NULL,
  package_slug text NOT NULL, package_title text NOT NULL, departure date NOT NULL, return_date date NOT NULL,
  travelers integer NOT NULL, lead_name text NOT NULL, lead_email text NOT NULL, phone text NOT NULL, notes text NOT NULL DEFAULT '',
  base_price integer NOT NULL, fees integer NOT NULL, total integer NOT NULL, currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'requested', terms_version text NOT NULL, cancellation_requested_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS booking_user_request_idx ON booking(user_id, request_key);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS booking_user_created_idx ON booking(user_id, created_at);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS contact_message (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, email text NOT NULL,
  subject text NOT NULL, message text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS newsletter_subscription (
  email text PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now()
);
