-- =========================================================================
-- TABEL PENYIMPANAN EMAIL PENGUNJUNG (PANDUAN GRATIS)
-- Jalankan script ini di Supabase Dashboard -> SQL Editor -> New Query -> Run
-- =========================================================================

CREATE TABLE IF NOT EXISTS public.guide_leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  source TEXT DEFAULT 'panduan-gratis-homepage',
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Berikan izin INSERT saja untuk role anon (aman: publik tidak bisa membaca email orang lain)
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON public.guide_leads TO anon;

ALTER TABLE public.guide_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public insert on guide_leads" ON public.guide_leads;
CREATE POLICY "Allow public insert on guide_leads"
ON public.guide_leads
FOR INSERT
TO anon
WITH CHECK (true);
