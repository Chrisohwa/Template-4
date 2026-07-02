"use client";
import AppLayout from "@src/components/AppLayout";
import PremiumCategoryPage from "@src/components/PageFragments/PremiumCategoryPage";
import { fetchProductsByCategory, fetchCategories, transformProductForComponent } from "@src/lib/api";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

const Page = () => {
	const params = useParams();
	const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id ?? "";

	// URL can be "slug-{numericId}" (e.g. "electronics-5") or just a plain slug
	const lastDash = rawId.lastIndexOf("-");
	const trailingPart = lastDash !== -1 ? rawId.slice(lastDash + 1) : "";
	const parsedId = Number.parseInt(trailingPart, 10);
	const hasNumericId = !Number.isNaN(parsedId) && String(parsedId) === trailingPart;

	const initialCategoryId = hasNumericId ? parsedId : Number.NaN;
	const slugFromUrl = hasNumericId ? rawId.slice(0, lastDash) : rawId;
	const nameFromSlug = slugFromUrl
		.split("-")
		.map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
		.join(" ");

	const [products, setProducts] = useState<any[]>([]);
	const [subcategories, setSubcategories] = useState<any[]>([]);
	const [displayName, setDisplayName] = useState("");
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const load = async () => {
			try {
				// Resolve the numeric category ID — either from URL or by slug lookup
				let categoryId = initialCategoryId;
				let resolvedName = nameFromSlug;

				if (Number.isNaN(categoryId)) {
					const res = await fetch(`/api/category/${encodeURIComponent(rawId)}`);
					if (res.ok) {
						const data = await res.json();
						const cat = Array.isArray(data) ? data[0] : data;
						if (cat?.id) {
							categoryId = cat.id;
							resolvedName = cat.name ?? resolvedName;
						}
					}
				}

				setDisplayName(resolvedName);

				const [productData, categoriesData] = await Promise.all([
					Number.isNaN(categoryId)
						? { products: [], total: 0, totalPages: 0 }
						: fetchProductsByCategory(categoryId, 1, 24),
					fetchCategories(),
				]);

				setProducts(productData.products.map(transformProductForComponent));
				setSubcategories(
					categoriesData.slice(0, 8).map((c) => ({
						name: c.name,
						count: c.count,
						href: `/category/${c.slug}-${c.id}`,
					}))
				);
			} catch (err) {
				console.error("Error loading category:", err);
			} finally {
				setLoading(false);
			}
		};
		load();
	}, [rawId]);

	if (loading) {
		return (
			<AppLayout>
				<div className='flex items-center justify-center min-h-screen'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary' />
				</div>
			</AppLayout>
		);
	}

	return (
		<AppLayout>
			<PremiumCategoryPage
				categoryName={displayName}
				categoryDescription={`Browse our full selection of ${displayName.toLowerCase()} products.`}
				breadcrumbs={[
					{ label: "Home", href: "/" },
					{ label: "Shop", href: "/category" },
					{ label: displayName, href: `/category/${rawId}` },
				]}
				products={products}
				subcategories={subcategories}
			/>
		</AppLayout>
	);
};

export default Page;
