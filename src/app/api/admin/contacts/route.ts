import { NextRequest, NextResponse } from "next/server";
import { query } from "@src/lib/db";
import { requireAdmin } from "../_lib/requireAdmin";
import { T } from "@src/lib/tables";

async function ensureReadColumn() {
  await query(
    `ALTER TABLE ${T.contactMessages} ADD COLUMN IF NOT EXISTS is_read BOOLEAN NOT NULL DEFAULT FALSE`
  );
}

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  try {
    await ensureReadColumn();

    const { searchParams } = req.nextUrl;
    const page  = Math.max(1, parseInt(searchParams.get("page")  || "1",  10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20", 10)));
    const offset = (page - 1) * limit;
    const search  = searchParams.get("search")  || "";
    const filter  = searchParams.get("filter")  || "all"; // all | unread | read

    const conditions: string[] = [];
    const params: any[] = [];
    let pi = 1;

    if (search) {
      conditions.push(`(name ILIKE $${pi} OR email ILIKE $${pi} OR subject ILIKE $${pi} OR message ILIKE $${pi})`);
      params.push(`%${search}%`);
      pi++;
    }
    if (filter === "unread") {
      conditions.push(`is_read = FALSE`);
    } else if (filter === "read") {
      conditions.push(`is_read = TRUE`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const countResult = await query(
      `SELECT COUNT(*) AS total FROM ${T.contactMessages} ${where}`,
      params
    );
    const total = parseInt(countResult[0].total, 10);

    const messages = await query(
      `SELECT id, name, email, phone, subject, message, is_read, created_at
       FROM ${T.contactMessages}
       ${where}
       ORDER BY created_at DESC
       LIMIT $${pi} OFFSET $${pi + 1}`,
      [...params, limit, offset]
    );

    const unreadCount = await query(
      `SELECT COUNT(*) AS total FROM ${T.contactMessages} WHERE is_read = FALSE`
    );

    return NextResponse.json({
      messages,
      total,
      page,
      pages: Math.ceil(total / limit),
      unread: parseInt(unreadCount[0].total, 10),
    });
  } catch (error) {
    console.error("Admin contacts GET error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
