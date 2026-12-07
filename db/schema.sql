-- Cloudflare D1 Schema for Elana Muslimah Registrations & Enquiries
-- Run locally: npx wrangler d1 execute elana-muslimah-db --local --file=./db/schema.sql
-- Run remotely: npx wrangler d1 execute elana-muslimah-db --remote --file=./db/schema.sql

CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  program_type TEXT NOT NULL, -- 'event' | 'course' | 'service'
  program_slug TEXT NOT NULL,
  program_title TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  age_group TEXT,
  city_country TEXT,
  preferred_track TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'confirmed'
);

CREATE INDEX IF NOT EXISTS idx_registrations_program
  ON registrations(program_slug, created_at DESC);

CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL
);
