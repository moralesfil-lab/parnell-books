import { getSql } from "@/lib/db";

export type Category = "Leadership" | "Emergency Management" | "Health & Welfare";

export type Book = {
  slug: string;
  title: string;
  author: string;
  categories: Category[];
  blurb: string;
};

export const categories: Category[] = ["Leadership", "Emergency Management", "Health & Welfare"];

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type BookRow = {
  slug: string;
  title: string;
  author: string;
  categories: string[];
  blurb: string;
};

function rowToBook(row: BookRow): Book {
  return {
    slug: row.slug,
    title: row.title,
    author: row.author,
    categories: row.categories as Category[],
    blurb: row.blurb,
  };
}

export async function getAllBooks(): Promise<Book[]> {
  const sql = getSql();
  const rows = (await sql`
    SELECT slug, title, author, categories, blurb
    FROM books
    ORDER BY created_at ASC
  `) as BookRow[];
  return rows.map(rowToBook);
}

export async function getBookBySlug(slug: string): Promise<Book | undefined> {
  const sql = getSql();
  const rows = (await sql`
    SELECT slug, title, author, categories, blurb
    FROM books
    WHERE slug = ${slug}
    LIMIT 1
  `) as BookRow[];
  return rows[0] ? rowToBook(rows[0]) : undefined;
}

export async function getFeaturedBook(): Promise<Book | undefined> {
  const sql = getSql();
  const rows = (await sql`SELECT value FROM settings WHERE key = 'featured_slug' LIMIT 1`) as {
    value: string | null;
  }[];
  const slug = rows[0]?.value;
  if (!slug) return undefined;
  return getBookBySlug(slug);
}
