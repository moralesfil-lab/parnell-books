import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { getBookBySlug } from "@/lib/books";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const sql = getSql();
  const rows = await sql`
    SELECT count(*)::int AS count FROM reactions WHERE book_slug = ${slug}
  `;
  return NextResponse.json({ count: rows[0]?.count ?? 0 });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!(await getBookBySlug(slug))) {
    return NextResponse.json({ error: "Unknown book" }, { status: 404 });
  }

  const body = await req.json().catch(() => null);
  const clientId = (body?.clientId ?? "").toString().trim().slice(0, 100);
  if (!clientId) {
    return NextResponse.json({ error: "Missing clientId" }, { status: 400 });
  }

  const sql = getSql();

  const existing = await sql`
    SELECT id FROM reactions WHERE book_slug = ${slug} AND client_id = ${clientId}
  `;

  if (existing.length > 0) {
    await sql`DELETE FROM reactions WHERE book_slug = ${slug} AND client_id = ${clientId}`;
  } else {
    await sql`INSERT INTO reactions (book_slug, client_id) VALUES (${slug}, ${clientId})`;
  }

  const rows = await sql`
    SELECT count(*)::int AS count FROM reactions WHERE book_slug = ${slug}
  `;

  return NextResponse.json({ count: rows[0]?.count ?? 0, active: existing.length === 0 });
}
