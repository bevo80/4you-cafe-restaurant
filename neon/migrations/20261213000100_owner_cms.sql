CREATE TABLE IF NOT EXISTS public.menu_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name_ar text NOT NULL,
  name_en text NOT NULL,
  image_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.menu_categories (id) ON DELETE RESTRICT,
  source_key text UNIQUE,
  name_ar text NOT NULL,
  name_en text NOT NULL,
  description_ar text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  image_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_available boolean NOT NULL DEFAULT true,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS menu_items_category_sort_idx
  ON public.menu_items (category_id, sort_order);

CREATE TABLE IF NOT EXISTS public.site_settings (
  id text PRIMARY KEY CHECK (id = 'global'),
  translations jsonb NOT NULL DEFAULT '{"ar": {}, "en": {}}'::jsonb,
  media jsonb NOT NULL DEFAULT '{}'::jsonb,
  deposit_amount numeric(10, 2) CHECK (deposit_amount IS NULL OR deposit_amount >= 0),
  collect_payer_phone boolean NOT NULL DEFAULT true,
  require_transfer_proof boolean NOT NULL DEFAULT true,
  receiving_number text NOT NULL DEFAULT '',
  accepted_transfer_methods jsonb NOT NULL DEFAULT '[]'::jsonb,
  address_ar text NOT NULL DEFAULT '',
  address_en text NOT NULL DEFAULT '',
  map_url text NOT NULL DEFAULT '',
  booking_enabled boolean NOT NULL DEFAULT false,
  available_times jsonb NOT NULL DEFAULT '[]'::jsonb,
  max_party_size smallint CHECK (max_party_size IS NULL OR max_party_size > 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.site_settings (id)
VALUES ('global')
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.reservation_requests (
  id uuid PRIMARY KEY,
  guest_name text NOT NULL,
  guest_notes text NOT NULL DEFAULT '',
  reservation_date date NOT NULL,
  reservation_time text NOT NULL,
  party_size smallint NOT NULL CHECK (party_size > 0),
  transfer_method text NOT NULL,
  payer_phone text,
  payer_phone_enabled boolean NOT NULL,
  transfer_proof_enabled boolean NOT NULL,
  transfer_methods_snapshot jsonb NOT NULL DEFAULT '[]'::jsonb,
  deposit_amount numeric(10, 2) NOT NULL CHECK (deposit_amount >= 0),
  evidence_object_key text,
  deposit_status text NOT NULL DEFAULT 'pending'
    CHECK (deposit_status IN ('pending', 'verified', 'rejected')),
  status text NOT NULL DEFAULT 'pending_verification'
    CHECK (status IN ('pending_verification', 'confirmed', 'rejected')),
  internal_note text NOT NULL DEFAULT '',
  ip_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by text
);

CREATE INDEX IF NOT EXISTS reservation_requests_status_date_idx
  ON public.reservation_requests (status, reservation_date, created_at DESC);

CREATE TABLE IF NOT EXISTS public.reservation_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reservation_id uuid NOT NULL REFERENCES public.reservation_requests (id) ON DELETE CASCADE,
  actor_user_id text,
  event_type text NOT NULL,
  previous_status text,
  new_status text,
  deposit_status text,
  internal_note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS reservation_events_reservation_idx
  ON public.reservation_events (reservation_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.api_rate_limits (
  scope text NOT NULL,
  ip_hash text NOT NULL,
  window_start timestamptz NOT NULL,
  request_count integer NOT NULL CHECK (request_count > 0),
  PRIMARY KEY (scope, ip_hash, window_start)
);
