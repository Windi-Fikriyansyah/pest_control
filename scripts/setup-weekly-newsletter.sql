-- =========================================================================
-- SETUP NEWSLETTER MINGGUAN OTOMATIS (VECOS)
-- Jalankan script ini di Supabase Dashboard -> SQL Editor -> New Query -> Run
-- =========================================================================

-- 1. Tambahkan kolom status berlangganan (is_subscribed) pada tabel guide_leads
ALTER TABLE public.guide_leads
ADD COLUMN IF NOT EXISTS is_subscribed BOOLEAN NOT NULL DEFAULT true;

-- 2. Tambahkan kolom penanda kapan artikel pernah dikirim di newsletter mingguan
--    agar artikel yang sama tidak terkirim berulang kali tiap minggu
ALTER TABLE public.articles
ADD COLUMN IF NOT EXISTS sent_in_newsletter_at TIMESTAMPTZ;

-- 3. Berikan izin akses ke role service_role agar Cron Job & Unsubscribe bisa membaca & update data
GRANT USAGE ON SCHEMA public TO service_role;
GRANT SELECT, UPDATE ON public.articles TO service_role;
GRANT SELECT, INSERT, UPDATE ON public.guide_leads TO service_role;
