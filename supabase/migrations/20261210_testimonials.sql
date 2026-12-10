-- Client testimonials. Run once in the Supabase SQL Editor.
-- Anyone can submit; only admins can read submissions. The public page reads
-- approved testimonials through published_testimonials(), which never returns
-- contact details, order references or the real name of anonymous clients.

BEGIN;

-- Admin check used by the policies below. Same definition as in
-- 20261109_security_hardening.sql, so running either file first is fine.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$
  SELECT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin');
$$;

CREATE TABLE IF NOT EXISTS public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),

  -- Private: used only to verify the client is real.
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 120),
  email text CHECK (email IS NULL OR (char_length(email) <= 200 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  whatsapp text CHECK (whatsapp IS NULL OR char_length(whatsapp) BETWEEN 7 AND 25),
  order_ref text CHECK (order_ref IS NULL OR char_length(order_ref) <= 80),
  service_month text CHECK (service_month IS NULL OR service_month ~ '^\d{4}-\d{2}$'),

  -- How the client chose to be named in public.
  name_display text NOT NULL CHECK (name_display IN ('full', 'initial', 'anonymous')),

  -- Public study profile.
  level text CHECK (level IS NULL OR level IN ('undergraduate', 'masters', 'phd', 'professional', 'other')),
  field_of_study text CHECK (field_of_study IS NULL OR char_length(field_of_study) <= 100),
  country text CHECK (country IS NULL OR char_length(country) <= 60),
  institution text CHECK (institution IS NULL OR char_length(institution) <= 150),
  show_institution boolean NOT NULL DEFAULT false,

  -- The testimonial itself.
  service text NOT NULL CHECK (char_length(service) BETWEEN 2 AND 80),
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  headline text CHECK (headline IS NULL OR char_length(headline) <= 120),
  quote text NOT NULL CHECK (char_length(quote) BETWEEN 30 AND 1500),
  outcome text CHECK (outcome IS NULL OR char_length(outcome) <= 160),

  -- Optional public proof, never shown for anonymous clients.
  photo_path text CHECK (photo_path IS NULL OR photo_path ~ '^pending/[0-9a-f-]{36}\.(jpg|png|webp)$'),
  linkedin_url text CHECK (linkedin_url IS NULL OR (char_length(linkedin_url) <= 200 AND linkedin_url ~* '^https://([a-z]{2,3}\.)?linkedin\.com/')),

  consent_publish boolean NOT NULL CHECK (consent_publish),

  -- Moderation, set by admins only.
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  verified boolean NOT NULL DEFAULT false,
  featured boolean NOT NULL DEFAULT false,
  admin_note text,
  approved_at timestamptz
);

CREATE INDEX IF NOT EXISTS testimonials_status_idx ON public.testimonials (status, featured DESC, approved_at DESC);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit a testimonial" ON public.testimonials;
CREATE POLICY "Anyone can submit a testimonial" ON public.testimonials
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    status = 'pending' AND verified = false AND featured = false
    AND admin_note IS NULL AND approved_at IS NULL
    AND (email IS NOT NULL OR whatsapp IS NOT NULL)
  );

DROP POLICY IF EXISTS "Admins can read testimonials" ON public.testimonials;
CREATE POLICY "Admins can read testimonials" ON public.testimonials
  FOR SELECT USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can moderate testimonials" ON public.testimonials;
CREATE POLICY "Admins can moderate testimonials" ON public.testimonials
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete testimonials" ON public.testimonials;
CREATE POLICY "Admins can delete testimonials" ON public.testimonials
  FOR DELETE USING (public.is_admin());

-- Public read: approved testimonials with private fields removed.
CREATE OR REPLACE FUNCTION public.published_testimonials()
RETURNS TABLE (
  id uuid,
  display_name text,
  name_display text,
  level text,
  field_of_study text,
  country text,
  institution text,
  service text,
  rating smallint,
  headline text,
  quote text,
  outcome text,
  photo_path text,
  linkedin_url text,
  verified boolean,
  featured boolean,
  service_month text,
  approved_at timestamptz
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$
  SELECT
    t.id,
    CASE t.name_display
      WHEN 'full' THEN btrim(t.full_name)
      WHEN 'initial' THEN
        split_part(btrim(t.full_name), ' ', 1)
        || CASE WHEN position(' ' IN btrim(t.full_name)) > 0
             THEN ' ' || upper(left(regexp_replace(btrim(t.full_name), '^.*\s', ''), 1)) || '.'
             ELSE '' END
      ELSE NULL
    END,
    t.name_display,
    t.level,
    t.field_of_study,
    t.country,
    CASE WHEN t.name_display <> 'anonymous' AND t.show_institution THEN t.institution END,
    t.service,
    t.rating,
    t.headline,
    t.quote,
    t.outcome,
    CASE WHEN t.name_display <> 'anonymous' THEN t.photo_path END,
    CASE WHEN t.name_display <> 'anonymous' THEN t.linkedin_url END,
    t.verified,
    t.featured,
    t.service_month,
    t.approved_at
  FROM public.testimonials t
  WHERE t.status = 'approved'
  ORDER BY t.featured DESC, t.approved_at DESC NULLS LAST;
$$;

REVOKE ALL ON FUNCTION public.published_testimonials() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.published_testimonials() TO anon, authenticated;

-- Photos: public bucket so approved photos can be shown; files get random names.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('testimonial-photos', 'testimonial-photos', true, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE
  SET public = true, file_size_limit = 2097152, allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

DROP POLICY IF EXISTS "Anyone can upload a testimonial photo" ON storage.objects;
CREATE POLICY "Anyone can upload a testimonial photo" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'testimonial-photos' AND (storage.foldername(name))[1] = 'pending');

DROP POLICY IF EXISTS "Admins can delete testimonial photos" ON storage.objects;
CREATE POLICY "Admins can delete testimonial photos" ON storage.objects
  FOR DELETE USING (bucket_id = 'testimonial-photos' AND public.is_admin());

COMMIT;
