-- ============================================================
-- RO Store — Initial Schema
-- Based on: data-architecture.md v1.0
-- ============================================================

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. ENUMS
-- ============================================================

CREATE TYPE order_status AS ENUM (
  'pending',
  'paid',
  'cancelled',
  'refunded'
);

CREATE TYPE product_category AS ENUM (
  'script_npc',
  'plugin_cpp',
  'visual_mod'
);

CREATE TYPE emulator_type AS ENUM (
  'rathena',
  'hercules',
  'both'
);

CREATE TYPE user_role AS ENUM (
  'customer',
  'admin'
);

-- ============================================================
-- 2. FUNCTIONS
-- ============================================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION fn_update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create profile on signup (triggered by auth.users insert)
CREATE OR REPLACE FUNCTION fn_create_profile_on_signup()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, discord_id, discord_username, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      ''
    ),
    NEW.raw_user_meta_data->>'provider_id',
    COALESCE(
      NEW.raw_user_meta_data->'custom_claims'->>'global_name',
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      ''
    ),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
EXCEPTION WHEN unique_violation THEN
  -- Profile already exists (e.g. re-signup with same Discord account)
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Generate license on payment confirmation
CREATE OR REPLACE FUNCTION fn_generate_license_on_payment()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'paid' AND OLD.status = 'pending' THEN
    INSERT INTO public.licenses (order_id, license_key)
    VALUES (NEW.id, encode(gen_random_bytes(16), 'hex'));
    NEW.paid_at = now();
  END IF;

  IF NEW.status = 'cancelled' AND OLD.status = 'pending' THEN
    NEW.cancelled_at = now();
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- 3. TABLES
-- ============================================================

-- profiles (extends auth.users)
CREATE TABLE public.profiles (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT NOT NULL,
  full_name       TEXT DEFAULT '',
  cpf             TEXT,
  discord_id      TEXT,
  discord_username TEXT,
  avatar_url      TEXT,
  role            user_role NOT NULL DEFAULT 'customer',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ADD CONSTRAINT profiles_email_unique UNIQUE (email);
ALTER TABLE public.profiles ADD CONSTRAINT profiles_discord_id_unique UNIQUE (discord_id);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

-- Trigger: create profile on auth signup
CREATE TRIGGER trg_auth_users_after_insert
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION fn_create_profile_on_signup();

-- products
CREATE TABLE public.products (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL,
  description     TEXT NOT NULL DEFAULT '',
  price           INTEGER NOT NULL,
  category        product_category NOT NULL,
  emulator        emulator_type NOT NULL,
  compatibility   JSONB NOT NULL DEFAULT '{}',
  images          TEXT[] NOT NULL DEFAULT '{}',
  video_url       TEXT,
  file_path       TEXT NOT NULL,
  is_active       BOOLEAN NOT NULL DEFAULT true,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.products ADD CONSTRAINT products_slug_unique UNIQUE (slug);
ALTER TABLE public.products ADD CONSTRAINT products_price_positive CHECK (price > 0);

CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

-- orders
CREATE TABLE public.orders (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  product_id          UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  product_title       TEXT NOT NULL,
  amount              INTEGER NOT NULL,
  status              order_status NOT NULL DEFAULT 'pending',
  payment_id          TEXT,
  payment_method      TEXT NOT NULL DEFAULT 'pix',
  terms_accepted_at   TIMESTAMPTZ,
  terms_ip            INET,
  paid_at             TIMESTAMPTZ,
  cancelled_at        TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.orders ADD CONSTRAINT orders_amount_positive CHECK (amount > 0);
ALTER TABLE public.orders ADD CONSTRAINT orders_payment_id_unique UNIQUE (payment_id);

CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

CREATE TRIGGER trg_orders_before_update_status
  BEFORE UPDATE OF status ON public.orders
  FOR EACH ROW EXECUTE FUNCTION fn_generate_license_on_payment();

-- licenses
CREATE TABLE public.licenses (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID NOT NULL REFERENCES public.orders(id) ON DELETE RESTRICT,
  license_key     TEXT NOT NULL,
  bound_ip        INET,
  ip_changed_at   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.licenses ADD CONSTRAINT licenses_order_id_unique UNIQUE (order_id);
ALTER TABLE public.licenses ADD CONSTRAINT licenses_license_key_unique UNIQUE (license_key);

CREATE TRIGGER trg_licenses_updated_at
  BEFORE UPDATE ON public.licenses
  FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp();

-- downloads
CREATE TABLE public.downloads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID NOT NULL REFERENCES public.orders(id) ON DELETE RESTRICT,
  user_id         UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  ip_address      INET NOT NULL,
  user_agent      TEXT,
  downloaded_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- audit_logs
CREATE TABLE public.audit_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action          TEXT NOT NULL,
  entity          TEXT NOT NULL,
  entity_id       UUID,
  metadata        JSONB NOT NULL DEFAULT '{}',
  ip_address      INET,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 4. INDEXES
-- ============================================================

-- profiles
CREATE INDEX idx_profiles_role ON public.profiles (role);
CREATE INDEX idx_profiles_discord_id ON public.profiles (discord_id);

-- products
CREATE INDEX idx_products_slug ON public.products (slug);
CREATE INDEX idx_products_category ON public.products (category);
CREATE INDEX idx_products_emulator ON public.products (emulator);
CREATE INDEX idx_products_is_active ON public.products (is_active);
CREATE INDEX idx_products_active_filter ON public.products (is_active, category, emulator);

-- orders
CREATE INDEX idx_orders_user_id ON public.orders (user_id);
CREATE INDEX idx_orders_status ON public.orders (status);
CREATE INDEX idx_orders_payment_id ON public.orders (payment_id);
CREATE INDEX idx_orders_created_at ON public.orders (created_at DESC);

-- licenses
CREATE INDEX idx_licenses_order_id ON public.licenses (order_id);
CREATE INDEX idx_licenses_license_key ON public.licenses (license_key);

-- downloads
CREATE INDEX idx_downloads_order_id ON public.downloads (order_id);
CREATE INDEX idx_downloads_user_id ON public.downloads (user_id);

-- audit_logs
CREATE INDEX idx_audit_logs_user_id ON public.audit_logs (user_id);
CREATE INDEX idx_audit_logs_action ON public.audit_logs (action);
CREATE INDEX idx_audit_logs_entity ON public.audit_logs (entity, entity_id);
CREATE INDEX idx_audit_logs_created_at ON public.audit_logs (created_at DESC);

-- ============================================================
-- 5. ROW LEVEL SECURITY
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.licenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper: check if current user is admin
CREATE OR REPLACE FUNCTION fn_is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- profiles
CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT USING (id = auth.uid());

CREATE POLICY profiles_select_admin ON public.profiles
  FOR SELECT USING (fn_is_admin());

CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- products
CREATE POLICY products_select_active ON public.products
  FOR SELECT USING (is_active = true);

CREATE POLICY products_select_admin ON public.products
  FOR SELECT USING (fn_is_admin());

CREATE POLICY products_insert_admin ON public.products
  FOR INSERT WITH CHECK (fn_is_admin());

CREATE POLICY products_update_admin ON public.products
  FOR UPDATE USING (fn_is_admin())
  WITH CHECK (fn_is_admin());

CREATE POLICY products_delete_admin ON public.products
  FOR DELETE USING (fn_is_admin());

-- orders
CREATE POLICY orders_select_own ON public.orders
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY orders_select_admin ON public.orders
  FOR SELECT USING (fn_is_admin());

CREATE POLICY orders_insert_own ON public.orders
  FOR INSERT WITH CHECK (user_id = auth.uid());

-- licenses
CREATE POLICY licenses_select_own ON public.licenses
  FOR SELECT USING (
    order_id IN (SELECT id FROM public.orders WHERE user_id = auth.uid())
  );

CREATE POLICY licenses_select_admin ON public.licenses
  FOR SELECT USING (fn_is_admin());

CREATE POLICY licenses_update_own ON public.licenses
  FOR UPDATE USING (
    order_id IN (SELECT id FROM public.orders WHERE user_id = auth.uid())
  )
  WITH CHECK (
    order_id IN (SELECT id FROM public.orders WHERE user_id = auth.uid())
  );

-- downloads
CREATE POLICY downloads_insert_own ON public.downloads
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY downloads_select_admin ON public.downloads
  FOR SELECT USING (fn_is_admin());

-- audit_logs
CREATE POLICY audit_logs_select_admin ON public.audit_logs
  FOR SELECT USING (fn_is_admin());

-- ============================================================
-- 6. STORAGE BUCKETS
-- ============================================================

-- Create buckets (run via Supabase Dashboard or API)
-- product-images: public bucket for product thumbnails/screenshots
-- product-files: private bucket for downloadable files (.zip, .dll)

INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('product-files', 'product-files', false);

-- Storage policies: product-images (public read, admin write)
CREATE POLICY "product_images_select_public" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "product_images_insert_admin" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'product-images' AND
    (SELECT fn_is_admin())
  );

CREATE POLICY "product_images_update_admin" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'product-images' AND
    (SELECT fn_is_admin())
  );

CREATE POLICY "product_images_delete_admin" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'product-images' AND
    (SELECT fn_is_admin())
  );

-- Storage policies: product-files (no public read, admin write)
CREATE POLICY "product_files_insert_admin" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'product-files' AND
    (SELECT fn_is_admin())
  );

CREATE POLICY "product_files_update_admin" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'product-files' AND
    (SELECT fn_is_admin())
  );

CREATE POLICY "product_files_delete_admin" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'product-files' AND
    (SELECT fn_is_admin())
  );
