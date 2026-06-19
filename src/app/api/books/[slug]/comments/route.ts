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
    SELECT id, name, body, created_at
    FROM comments
    WHERE book_slug = ${slug}
    ORDER BY created_at DESC
  `;
  return NextResponse.json({ comments: rows });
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
  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, comment, website } = body as {
    name?: string;
    comment?: string;
    website?: string;
  };

  // Honeypot field — real users never fill this in.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  const trimmedName = (name ?? "").trim().slice(0, 80);
  const trimmedComment = (comment ?? "").trim().slice(0, 2000);

  if (!trimmedName || !trimmedComment) {
    return NextResponse.json({ error: "Name and comment are required" }, { status: 400 });
  }

  const sql = getSql();

  const recent = await sql`
    SELECT id FROM comments
    WHERE book_slug = ${slug} AND created_at > now() - interval '20 seconds'
    ORDER BY created_at DESC
    LIMIT 1
  `;
  if (recent.length > 0) {
    return NextResponse.json(
      { error: "You're posting too quickly — please wait a moment." },
      { status: 429 }
    );
  }

  const inserted = await sql`
    INSERT INTO comments (book_slug, name, body)
    VALUES (${slug}, ${trimmedName}, ${trimmedComment})
    RETURNING id, name, body, created_at
  `;

  return NextResponse.json({ comment: inserted[0] }, { status: 201 });
}
