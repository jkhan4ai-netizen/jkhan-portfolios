-- ============================================
-- Jkhan Portfolio — Database Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- ============================================
-- 1. TABLES
-- ============================================

-- Works (portfolio items)
CREATE TABLE IF NOT EXISTS works (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_uz TEXT,
  title_ru TEXT,
  category TEXT NOT NULL CHECK (category IN (
    'motion-graphics',
    'youtube-thumbnails',
    'stream-overlays',
    'video-editing',
    'ui-ux',
    'branding-print'
  )),
  cover_image TEXT NOT NULL,
  description TEXT,
  description_uz TEXT,
  description_ru TEXT,
  video_url TEXT,
  tags TEXT[] DEFAULT '{}',
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Services (pricing cards)
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  title_uz TEXT,
  title_ru TEXT,
  price TEXT NOT NULL,
  features TEXT[] DEFAULT '{}',
  features_uz TEXT[] DEFAULT '{}',
  features_ru TEXT[] DEFAULT '{}',
  cta_text TEXT DEFAULT 'Order',
  cta_text_uz TEXT DEFAULT 'Buyurtma berish',
  cta_text_ru TEXT DEFAULT 'Заказать',
  display_order INTEGER DEFAULT 0,
  is_popular BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Messages (contact form submissions)
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  service TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- About (bio and skills — single row)
CREATE TABLE IF NOT EXISTS about (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  bio TEXT NOT NULL DEFAULT '',
  bio_uz TEXT,
  bio_ru TEXT,
  photo_url TEXT,
  skills JSONB DEFAULT '[]'::jsonb,
  tools JSONB DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. INDEXES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_works_category ON works(category);
CREATE INDEX IF NOT EXISTS idx_works_display_order ON works(display_order);
CREATE INDEX IF NOT EXISTS idx_services_display_order ON services(display_order);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_is_read ON messages(is_read);

-- ============================================
-- 3. UPDATED_AT TRIGGER
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER works_updated_at
  BEFORE UPDATE ON works
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER about_updated_at
  BEFORE UPDATE ON about
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- ============================================
-- 4. ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE works ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE about ENABLE ROW LEVEL SECURITY;

-- Public can READ works, services, about
CREATE POLICY "Anyone can read works"
  ON works FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read services"
  ON services FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read about"
  ON about FOR SELECT
  USING (true);

-- Public can INSERT messages (contact form)
CREATE POLICY "Anyone can send messages"
  ON messages FOR INSERT
  WITH CHECK (true);

-- Service role (admin via API routes) has FULL access
-- These use auth.role() which returns 'service_role' for service key
CREATE POLICY "Service role manages works"
  ON works FOR ALL
  USING (current_setting('request.jwt.claim.role', true) = 'service_role');

CREATE POLICY "Service role manages services"
  ON services FOR ALL
  USING (current_setting('request.jwt.claim.role', true) = 'service_role');

CREATE POLICY "Service role manages messages"
  ON messages FOR ALL
  USING (current_setting('request.jwt.claim.role', true) = 'service_role');

CREATE POLICY "Service role manages about"
  ON about FOR ALL
  USING (current_setting('request.jwt.claim.role', true) = 'service_role');
