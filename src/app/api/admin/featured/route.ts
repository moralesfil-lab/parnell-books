import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const sql = getSql();
  const rows = await sql`SELECT value FROM settings WHERE key = 'featured_slug' LIMIT 1`;
  return NextResponse.json({ slug: rows[0]?.value ?? null });
}

export async function PUT(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const slug = (body?.slug ?? "").toString().trim();
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const sql = getSql();

  const book = await sql`SELECT slug FROM books WHERE slug = ${slug} LIMIT 1`;
  if (book.length === 0) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  await sql`
    INSERT INTO settings (key, value)
    VALUES ('featured_slug', ${slug})
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
  `;

  return NextResponse.json({ ok: true, slug });
}
