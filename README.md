# David Parnell — Reading List

Next.js 16 (App Router) + Tailwind v4 + shadcn/ui site for David Parnell's book
recommendations: leadership, emergency management, and health & welfare. Includes
per-book reactions and comments backed by Postgres.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without `DATABASE_URL` set, the site works fully —
comments/reactions just stay empty until the database is connected (see below).

## Project structure

- `src/lib/books.ts` — the reading list data (title, author, category, blurb).
  Edit this file to add/remove/edit books — no database changes needed.
- `src/app/reading-list/[slug]` — book detail page (comments + reactions live here)
- `src/app/api/books/[slug]/comments` and `.../reactions` — API routes backed by Postgres
- `db/schema.sql` — run this once against your database to create the `comments`
  and `reactions` tables

## Deploying to Vercel

1. **Push this repo to GitHub** (create a new repo, then `git remote add origin ...`
   and `git push -u origin main`).
2. **Import the repo on Vercel** — vercel.com/new, select the GitHub repo. Defaults
   are fine (Next.js is auto-detected).
3. **Add a Postgres database** — in the Vercel project, go to Storage → Create
   Database → Postgres (powered by Neon). This automatically sets a `DATABASE_URL`
   environment variable on your project.
4. **Run the schema** — open the database's Query/SQL editor in the Vercel dashboard
   and paste the contents of `db/schema.sql`, then run it. This only needs to happen once.
5. **Redeploy** — trigger a redeploy (or just push another commit) so the app picks
   up the `DATABASE_URL` env var.

Your site will be live at `<project-name>.vercel.app`. You can add a custom domain
later from the Vercel project's Settings → Domains tab.

## Adding or editing books

Open `src/lib/books.ts` and edit the `raw` array — add a new object with `title`,
`author`, `categories`, and `blurb`. The page slug and static page are generated
automatically. Commit and push; Vercel redeploys automatically.
