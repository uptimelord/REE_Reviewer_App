-- REE Mastery Studio — Cloudflare D1 (SQLite) Schema
-- Run manually via: npx wrangler d1 execute ree-mastery-db --remote --file=migrations/0001_init.sql
-- Note: The Pages Functions API also runs CREATE TABLE IF NOT EXISTS automatically on first request.

CREATE TABLE IF NOT EXISTS profiles (
  profile_id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS question_progress (
  profile_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  last_correct INTEGER NOT NULL DEFAULT 0,
  last_choice INTEGER,
  last_seen TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (profile_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_qprog_profile
  ON question_progress (profile_id);

CREATE TABLE IF NOT EXISTS exam_sessions (
  id TEXT PRIMARY KEY,
  profile_id TEXT NOT NULL,
  date TEXT NOT NULL,
  pack_id TEXT NOT NULL,
  pack_title TEXT NOT NULL,
  mode TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  items_json TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_profile_date
  ON exam_sessions (profile_id, date DESC);

CREATE TABLE IF NOT EXISTS custom_packs (
  profile_id TEXT NOT NULL,
  pack_id TEXT NOT NULL,
  pack_json TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (profile_id, pack_id)
);
