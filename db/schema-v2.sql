-- Run these against your Neon/Vercel Postgres database, one statement at a
-- time, to add support for admin-managed books and the "currently
-- recommending" setting. Run after the original db/schema.sql.

CREATE TABLE IF NOT EXISTS books (
  id            BIGSERIAL PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  title         TEXT NOT NULL,
  author        TEXT NOT NULL,
  categories    TEXT[] NOT NULL,
  blurb         TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS settings (
  key           TEXT PRIMARY KEY,
  value         TEXT
);
