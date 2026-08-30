-- VisitLog table for analytics persistence
CREATE TABLE IF NOT EXISTS public.visitlog_visits (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  site_id text NOT NULL,
  path text NOT NULL DEFAULT '/',
  referrer text DEFAULT '',
  country text DEFAULT 'Unknown',
  session_id text NOT NULL,
  event_type text NOT NULL DEFAULT 'pageview',
  event_name text DEFAULT '',
  ts bigint NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_visitlog_site_ts ON public.visitlog_visits(site_id, ts);
CREATE INDEX IF NOT EXISTS idx_visitlog_site_event ON public.visitlog_visits(site_id, event_type);

ALTER TABLE public.visitlog_visits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role can insert visits" ON public.visitlog_visits FOR INSERT TO service_role WITH CHECK (true);
CREATE POLICY "Service role can select visits" ON public.visitlog_visits FOR SELECT TO service_role USING (true);
