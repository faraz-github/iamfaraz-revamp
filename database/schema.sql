-- ═══════════════════════════════════════════════════
-- Portfolio Database Schema
-- Run this in Supabase SQL Editor (once, in order)
-- ═══════════════════════════════════════════════════

-- 1. PROJECTS ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS projects (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            TEXT NOT NULL,
  description      TEXT NOT NULL,
  short_description TEXT NOT NULL,
  images           JSONB DEFAULT '[]',
  image_gallery    TEXT[] DEFAULT '{}',
  featured         BOOLEAN DEFAULT false,
  "order"          INTEGER DEFAULT 0,
  tech_stack       TEXT[] DEFAULT '{}',
  metrics          JSONB DEFAULT '{}',
  live_link        TEXT,
  github_link      TEXT,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS projects_featured_idx ON projects(featured);
CREATE INDEX IF NOT EXISTS projects_order_idx ON projects("order");

-- 2. TESTIMONIALS ──────────────────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name      TEXT NOT NULL,
  client_title     TEXT NOT NULL,
  testimonial_text TEXT NOT NULL,
  avatar_url       TEXT,
  initials         TEXT GENERATED ALWAYS AS (
    UPPER(
      SUBSTRING(client_name FROM 1 FOR 1) ||
      COALESCE(
        SUBSTRING(client_name FROM POSITION(' ' IN client_name) + 1 FOR 1),
        ''
      )
    )
  ) STORED,
  featured         BOOLEAN DEFAULT false,
  "order"          INTEGER DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS testimonials_featured_idx ON testimonials(featured);

-- 3. SKILLS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS skills (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT NOT NULL,
  category         TEXT NOT NULL DEFAULT 'Other',
  icon_url         TEXT,
  icon_type        TEXT NOT NULL DEFAULT 'emoji',
  icon_emoji       TEXT,
  "order"          INTEGER DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS skills_category_idx ON skills(category);

-- 4. ABOUT CONTENT ─────────────────────────────────
CREATE TABLE IF NOT EXISTS about_content (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section          TEXT NOT NULL UNIQUE,
  content          TEXT NOT NULL DEFAULT '',
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- 5. PERSONAL CONTENT ──────────────────────────────
CREATE TABLE IF NOT EXISTS personal_content (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                 TEXT NOT NULL,
  title                TEXT NOT NULL,
  email                TEXT NOT NULL,
  phone                TEXT,
  availability         BOOLEAN DEFAULT true,
  availability_status  TEXT DEFAULT 'Available',
  location             TEXT,
  social_links         JSONB DEFAULT '{}',
  updated_at           TIMESTAMPTZ DEFAULT now()
);

-- 6. CONTACTS ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS contacts (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT NOT NULL,
  email            TEXT NOT NULL,
  phone            TEXT,
  subject          TEXT NOT NULL,
  message          TEXT NOT NULL,
  is_read          BOOLEAN DEFAULT false,
  status           TEXT DEFAULT 'new',
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS contacts_status_idx ON contacts(status);
CREATE INDEX IF NOT EXISTS contacts_created_at_idx ON contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS contacts_is_read_idx ON contacts(is_read);

-- 7. ADMIN USERS ───────────────────────────────────
CREATE TABLE IF NOT EXISTS admin_users (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username         TEXT NOT NULL UNIQUE,
  password_hash    TEXT NOT NULL,
  is_active        BOOLEAN DEFAULT true,
  created_at       TIMESTAMPTZ DEFAULT now(),
  last_login       TIMESTAMPTZ
);

-- ═══════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ═══════════════════════════════════════════════════

ALTER TABLE projects         ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials     ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills           ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_content    ENABLE ROW LEVEL SECURITY;
ALTER TABLE personal_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts         ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users      ENABLE ROW LEVEL SECURITY;

-- Public can read portfolio content (anon key)
CREATE POLICY "public_read_projects"         ON projects         FOR SELECT TO anon USING (true);
CREATE POLICY "public_read_testimonials"     ON testimonials     FOR SELECT TO anon USING (true);
CREATE POLICY "public_read_skills"           ON skills           FOR SELECT TO anon USING (true);
CREATE POLICY "public_read_about"            ON about_content    FOR SELECT TO anon USING (true);
CREATE POLICY "public_read_personal"         ON personal_content FOR SELECT TO anon USING (true);

-- Public can INSERT contacts (contact form — anon key)
CREATE POLICY "public_insert_contacts"       ON contacts         FOR INSERT TO anon WITH CHECK (true);

-- Service role gets full access to everything (used by API routes via SUPABASE_SERVICE_ROLE_KEY)
-- No explicit policy needed — service role bypasses RLS by default

-- ═══════════════════════════════════════════════════
-- STORAGE BUCKETS
-- Run these in Supabase Dashboard → Storage → New Bucket
-- OR execute via Supabase Storage API
-- ═══════════════════════════════════════════════════
-- Bucket: project-images    (Public: true)
-- Bucket: testimonial-avatars (Public: true)
-- Bucket: skill-icons       (Public: true)

-- ═══════════════════════════════════════════════════
-- SEED: Default about_content sections
-- ═══════════════════════════════════════════════════
INSERT INTO about_content (section, content) VALUES
  ('main', 'I''m a full-stack developer and designer who turns ideas into fast, scalable web products. I specialise in building everything from MVPs to production systems — clean code, thoughtful UX, and results that matter to your business.'),
  ('highlights', 'Next.js & React expert
TypeScript-first development
UI/UX design with Figma
Supabase & PostgreSQL databases
Vercel deployment & CI/CD')
ON CONFLICT (section) DO NOTHING;

-- ═══════════════════════════════════════════════════
-- App settings (key/value)
-- ═══════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS app_settings (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Default: contact-form auto-reply to submitters is OFF until Gmail B is configured.
INSERT INTO app_settings (key, value) VALUES ('user_auto_reply_enabled', 'false')
ON CONFLICT (key) DO NOTHING;
