-- Run this once against your Neon/Vercel Postgres database to set up tables.
-- Vercel dashboard -> Storage -> your Postgres/Neon db -> Query / SQL editor.

CREATE TABLE IF NOT EXISTS comments (
  id            BIGSERIAL PRIMARY KEY,
  book_slug     TEXT NOT NULL,
  name          TEXT NOT NULL,
  body          TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_comments_book_slug ON comments (book_slug);

CREATE TABLE IF NOT EXISTS reactions (
  id            BIGSERIAL PRIMARY KEY,
  book_slug     TEXT NOT NULL,
  client_id     TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (book_slug, client_id)
);

CREATE INDEX IF NOT EXISTS idx_reactions_book_slug ON reactions (book_slug);
