import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin-auth";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) {
    return NextResponse.json({ error: "Invalid comment id" }, { status: 400 });
  }

  const sql = getSql();
  const deleted = await sql`DELETE FROM comments WHERE id = ${numericId} RETURNING id`;

  if (deleted.length === 0) {
    return NextResponse.json({ error: "Comment not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
