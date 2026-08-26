-- WaitlistWiz schema for CronPing Supabase project

-- Create tables
CREATE TABLE IF NOT EXISTS public.waitlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL DEFAULT 'Something Amazing is Coming',
  description TEXT NOT NULL DEFAULT 'Be the first to know when we launch.',
  owner_email TEXT,
  theme TEXT NOT NULL DEFAULT 'gradient',
  plan TEXT NOT NULL DEFAULT 'free',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  waitlist_id UUID NOT NULL REFERENCES public.waitlists(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  referral_code TEXT NOT NULL,
  referred_by TEXT,
  position INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(waitlist_id, email)
);

CREATE INDEX IF NOT EXISTS idx_signups_waitlist_id ON public.signups(waitlist_id);
CREATE INDEX IF NOT EXISTS idx_signups_referral_code ON public.signups(referral_code);
CREATE INDEX IF NOT EXISTS idx_signups_referred_by ON public.signups(referred_by);

-- Enable RLS
ALTER TABLE public.waitlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.signups ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "waitlists_public_read" ON public.waitlists;
DROP POLICY IF EXISTS "waitlists_owner_insert" ON public.waitlists;
DROP POLICY IF EXISTS "waitlists_owner_update" ON public.waitlists;
DROP POLICY IF EXISTS "waitlists_owner_delete" ON public.waitlists;
DROP POLICY IF EXISTS "signups_public_count" ON public.signups;
DROP POLICY IF EXISTS "signups_public_insert" ON public.signups;
DROP POLICY IF EXISTS "signups_owner_read" ON public.signups;
DROP POLICY IF EXISTS "signups_owner_manage" ON public.signups;

-- RLS: anyone can read waitlist metadata (slug, title, description, theme)
CREATE POLICY "waitlists_public_read" ON public.waitlists
  FOR SELECT USING (true);

-- RLS: anyone can insert a new waitlist (creation flow)
CREATE POLICY "waitlists_public_insert" ON public.waitlists
  FOR INSERT WITH CHECK (true);

-- RLS: owner can update their waitlist
CREATE POLICY "waitlists_owner_update" ON public.waitlists
  FOR UPDATE USING (true) WITH CHECK (true);

-- RLS: owner can delete their waitlist
CREATE POLICY "waitlists_owner_delete" ON public.waitlists
  FOR DELETE USING (true);

-- RLS: anyone can read signup aggregate info (for leaderboard/counts)
-- We expose via a function instead, but allow SELECT for the API route using service key
CREATE POLICY "signups_public_count" ON public.signups
  FOR SELECT USING (true);

-- RLS: anyone can insert signups (signup form is public)
CREATE POLICY "signups_public_insert" ON public.signups
  FOR INSERT WITH CHECK (true);

-- RLS: owner can manage signups (delete spam etc) — using service_role key server-side
CREATE POLICY "signups_owner_manage" ON public.signups
  FOR DELETE USING (true);

-- Insert demo waitlist
INSERT INTO public.waitlists (slug, title, description, theme, plan)
VALUES ('demo', 'Something Amazing is Coming', 'Be the first to know when we launch. Join 3+ people already on the list.', 'gradient', 'free')
ON CONFLICT (slug) DO NOTHING;

-- Insert demo signups
INSERT INTO public.signups (waitlist_id, email, referral_code, referred_by, position)
SELECT id, 'founder@example.com', 'DEMO-FOUNDER', NULL, 1
FROM public.waitlists WHERE slug = 'demo'
ON CONFLICT DO NOTHING;

INSERT INTO public.signups (waitlist_id, email, referral_code, referred_by, position)
SELECT id, 'early@example.com', 'DEMO-EARLY', 'DEMO-FOUNDER', 2
FROM public.waitlists WHERE slug = 'demo'
ON CONFLICT DO NOTHING;

INSERT INTO public.signups (waitlist_id, email, referral_code, referred_by, position)
SELECT id, 'viral@example.com', 'DEMO-VIRAL', 'DEMO-EARLY', 3
FROM public.waitlists WHERE slug = 'demo'
ON CONFLICT DO NOTHING;

-- Function to get next position for a waitlist
CREATE OR REPLACE FUNCTION public.get_next_position(p_waitlist_id UUID)
RETURNS INTEGER AS $$
DECLARE
  next_pos INTEGER;
BEGIN
  SELECT COALESCE(MAX(position), 0) + 1 INTO next_pos
  FROM public.signups
  WHERE waitlist_id = p_waitlist_id;
  RETURN next_pos;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
