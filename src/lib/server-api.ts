import { query } from './db';
import { hydrateProducts } from './productHelpers';
import { T } from './tables';
import type { Product, Category } from './api';

export async function fetchFeaturedProductsDirect(limit: number = 12): Promise<Product[]> {
	try {
		const rows = await query(
			`SELECT * FROM ${T.products} WHERE status = 'publish' ORDER BY created_at DESC LIMIT $1`,
			[limit],
		);
		return (await hydrateProducts(rows)) as Product[];
	} catch (error) {
		console.error('Error fetching featured products:', error);
		return [];
	}
}

export async function fetchCategoriesDirect(): Promise<Category[]> {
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

		return catRows.map((c: any) => ({
			id: c.id,
			name: c.name,
			slug: c.slug,
			description: c.description ?? '',
			parent: c.parent_id ?? 0,
			count: countMap.get(c.id) ?? 0,
			image: c.image_url ? { id: 0, src: c.image_url, name: '', alt: '' } : null,
		})) as Category[];
	} catch (error) {
		console.error('Error fetching categories:', error);
		return [];
	}
}

export async function fetchBannerSlidesDirect() {
	try {
		const rows = await query(
			`SELECT * FROM ${T.banners} WHERE show = true ORDER BY created_at DESC`,
		);
		return rows.map((b: any, i: number) => ({
			id: i + 1,
			title: b.name ?? 'Special Offer',
			subtitle: 'Explore our latest collection of premium products',
			cta: 'Shop Now',
			href: b.url ?? '/category',
			image: b.image_url,
			badge: 'Featured',
		}));
	} catch (error) {
		console.error('Error fetching banners:', error);
		return [];
	}
}
