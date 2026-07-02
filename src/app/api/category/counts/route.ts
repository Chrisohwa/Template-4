import { NextResponse } from "next/server";
import { query } from "@src/lib/db";
import { T } from "@src/lib/tables";

// GET /api/category/counts
// Returns live product counts per category based on the junction table.
// Only counts products with status = 'publish'.
// Response: [{ id: number, count: number }]
export async function GET() {
	try {
		const rows = await query<{ id: number; count: number }>(
			`SELECT pc.category_id AS id,
                    COUNT(DISTINCT p.id)::int AS count
             FROM ${T.productCategories} pc
             JOIN ${T.products} p
               ON p.id = pc.product_id
              AND p.status = 'publish'
             GROUP BY pc.category_id`,
		);

		return NextResponse.json(rows);
	} catch (error: any) {
		console.error("Category counts error:", error);
		return NextResponse.json(
			{ message: "Server error", detail: error?.message },
			{ status: 500 },
		);
	}
}
