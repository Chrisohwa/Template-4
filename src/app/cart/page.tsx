"use client";
import AppLayout from "@src/components/AppLayout";
import dynamicImport from "next/dynamic";

export const dynamic = "force-dynamic";

const PremiumCartPage = dynamicImport(
	() => import("@src/components/PageFragments/PremiumCartPage"),
	{ ssr: false }
);
import { useRouter } from "next/navigation";
import { fetchFeaturedProducts, transformProductForComponent } from "@src/lib/api";
import { useState, useEffect } from "react";

const Page = () => {
	const router = useRouter();
	const [recommendedProducts, setRecommendedProducts] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadRecommendedProducts = async () => {
			try {
				const productsData = await fetchFeaturedProducts(6); // Get 6 recommended products
				const transformedProducts = productsData.map(transformProductForComponent);
				setRecommendedProducts(transformedProducts);
			} catch (error) {
				console.error('Error loading recommended products:', error);
			} finally {
				setLoading(false);
			}
		};

		loadRecommendedProducts();
	}, []);

	const handleCheckout = () => {
		router.push('/checkout');
	};

	if (loading) {
		return (
			<AppLayout>
				<div className="flex items-center justify-center min-h-screen">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
				</div>
			</AppLayout>
		);
	}

	return (
		<AppLayout>
			<PremiumCartPage
				recommendedProducts={recommendedProducts}
				onCheckout={handleCheckout}
			/>
		</AppLayout>
	);
};

export default Page;
