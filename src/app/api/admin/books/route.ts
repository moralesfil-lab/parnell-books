import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin-auth";
import { categories as allowedCategories, slugify } from "@/lib/books";

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const sql = getSql();
  const rows = await sql`
    SELECT slug, title, author, categories, blurb, created_at
    FROM books
    ORDER BY created_at ASC
  `;
  return NextResponse.json({ books: rows });
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const title = (body.title ?? "").toString().trim();
  const author = (body.author ?? "").toString().trim();
  const blurb = (body.blurb ?? "").toString().trim();
  const categories = Array.isArray(body.categories) ? body.categories : [];

  if (!title || !author || !blurb || categories.length === 0) {
    return NextResponse.json(
      { error: "Title, author, blurb, and at least one category are required" },
      { status: 400 }
    );
  }

  const invalid = categories.find((c: string) => !allowedCategories.includes(c as never));
  if (invalid) {
    return NextResponse.json({ error: `Unknown category: ${invalid}` }, { status: 400 });
  }

  const slug = slugify(title);
  const sql = getSql();

  const existing = await sql`SELECT slug FROM books WHERE slug = ${slug} LIMIT 1`;
  if (existing.length > 0) {
    return NextResponse.json(
      { error: "A book with this title already exists" },
      { status: 409 }
    );
  }

  const inserted = await sql`
    INSERT INTO books (slug, title, author, categories, blurb)
    VALUES (${slug}, ${title}, ${author}, ${categories}, ${blurb})
    RETURNING slug, title, author, categories, blurb, created_at
  `;

  return NextResponse.json({ book: inserted[0] }, { status: 201 });
}
