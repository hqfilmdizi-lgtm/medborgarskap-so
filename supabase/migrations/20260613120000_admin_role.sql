-- Admin role on profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'user';

CREATE INDEX IF NOT EXISTS idx_profiles_email_lower ON public.profiles (lower(email));

UPDATE public.profiles
SET role = 'admin'
WHERE lower(email) = 'hqfilmdizi@gmail.com';
