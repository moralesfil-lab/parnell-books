import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sql = getSql();
  const rows = await sql`
    SELECT c.id, c.book_slug, c.name, c.body, c.created_at, b.title AS book_title
    FROM comments c
    LEFT JOIN books b ON b.slug = c.book_slug
    ORDER BY c.created_at DESC
  `;
  return NextResponse.json({ comments: rows });
}
