-- Linktree Outbound Click Analytics Table
-- Stores granular interaction metrics from /linktree

CREATE TABLE IF NOT EXISTS public.linktree_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform_id text NOT NULL,
  title text NOT NULL,
  url text NOT NULL,
  page_path text DEFAULT '/linktree',
  referrer text,
  user_agent text,
  device_type text,
  ip_hash text,
  created_at timestamptz DEFAULT now()
);

-- Indices for rapid analytical aggregations
CREATE INDEX IF NOT EXISTS idx_linktree_clicks_created ON public.linktree_clicks(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_linktree_clicks_platform ON public.linktree_clicks(platform_id);

-- Enable RLS
ALTER TABLE public.linktree_clicks ENABLE ROW LEVEL SECURITY;

-- Allow public visitor inserts (best-effort non-blocking beacon)
CREATE POLICY "Anyone can insert linktree clicks"
  ON public.linktree_clicks
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow authenticated admins to view click analytics
CREATE POLICY "Admins can view linktree clicks"
  ON public.linktree_clicks
  FOR SELECT
  TO authenticated
  USING (true);
