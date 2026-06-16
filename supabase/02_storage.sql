-- ============================================
-- Jkhan Portfolio — Storage Setup
-- Run this in Supabase SQL Editor AFTER 01_schema.sql
-- ============================================

-- Create storage bucket for portfolio images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-images',
  'portfolio-images',
  true,
  5242880, -- 5MB max
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to portfolio images
CREATE POLICY "Public read portfolio images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-images');

-- Allow service role to upload/delete
CREATE POLICY "Service role upload portfolio images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'portfolio-images'
    AND current_setting('request.jwt.claim.role', true) = 'service_role'
  );

CREATE POLICY "Service role update portfolio images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'portfolio-images'
    AND current_setting('request.jwt.claim.role', true) = 'service_role'
  );

CREATE POLICY "Service role delete portfolio images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'portfolio-images'
    AND current_setting('request.jwt.claim.role', true) = 'service_role'
  );
