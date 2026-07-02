import { NextRequest, NextResponse } from "next/server";
import { query } from "@src/lib/db";
import { T } from "@src/lib/tables";

// GET /api/category — returns all root-level categories
export async function GET(_req: NextRequest) {
	try {
		const [catRows, countRows] = await Promise.all([
			query(
				`SELECT id, name, slug, description, parent_id, image_url
         FROM ${T.categories}
         ORDER BY name ASC`,
			),
			query<{ id: number; count: number }>(
				`SELECT pc.category_id AS id, COUNT(DISTINCT p.id)::int AS count
         FROM ${T.productCategories} pc
         JOIN ${T.products} p ON p.id = pc.product_id AND p.status = 'publish'
         GROUP BY pc.category_id`,
			),
		]);

		const countMap = new Map(countRows.map((r) => [r.id, r.count]));

		const categories = catRows.map((c) => ({
			id: c.id,
			name: c.name,
			slug: c.slug,
			description: c.description ?? "",
			parent: c.parent_id ?? 0,
			count: countMap.get(c.id) ?? 0,
			image: c.image_url ? { id: 0, src: c.image_url, name: "", alt: "" } : null,
		}));

		return NextResponse.json(categories);
	} catch (error: any) {
		console.error("Categories list error:", error);
		return NextResponse.json({ message: "Server error", detail: error?.message }, { status: 500 });
	}
}
