import { NextRequest, NextResponse } from "next/server";
import { query } from "@src/lib/db";
import { requireAdmin } from "../../_lib/requireAdmin";
import { T } from "@src/lib/tables";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const { id: rawId } = await params;
  const id = parseInt(rawId, 10);
  if (isNaN(id)) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  try {
    await query(
      `UPDATE ${T.contactMessages} SET is_read = TRUE WHERE id = $1`,
      [id]
    );
    return NextResponse.json({ message: "Marked as read" });
  } catch (error) {
    console.error("Admin contacts PATCH error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const { id: rawId } = await params;
  const id = parseInt(rawId, 10);
  if (isNaN(id)) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  try {
    await query(`DELETE FROM ${T.contactMessages} WHERE id = $1`, [id]);
    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    console.error("Admin contacts DELETE error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
