import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin-auth";
import { categories as allowedCategories } from "@/lib/books";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { slug } = await params;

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

  const sql = getSql();
  const updated = await sql`
    UPDATE books
    SET title = ${title}, author = ${author}, categories = ${categories}, blurb = ${blurb}, updated_at = now()
    WHERE slug = ${slug}
    RETURNING slug, title, author, categories, blurb, created_at
  `;

  if (updated.length === 0) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  return NextResponse.json({ book: updated[0] });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { slug } = await params;

  const sql = getSql();
  const deleted = await sql`DELETE FROM books WHERE slug = ${slug} RETURNING slug`;

  if (deleted.length === 0) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
