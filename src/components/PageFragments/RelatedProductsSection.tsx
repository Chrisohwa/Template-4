import React from "react";
import { useProductsByCategory } from "../lib/woocommerce";
import LuxuryProductCard from "../Cards/LuxuryProductCard";
import { convertToSlug } from "@constants";

const SkeletonCard = () => (
	<div className="animate-pulse">
		<div className="aspect-square bg-gray-100 rounded-2xl mb-3" />
		<div className="h-3 bg-gray-100 rounded w-3/4 mb-2" />
		<div className="h-4 bg-gray-100 rounded w-1/2" />
	</div>
);

interface RelatedProductsSectionProps {
	productCategoryId: string;
}

const RelatedProductsSection = ({ productCategoryId }: RelatedProductsSectionProps) => {
	const { data: categoryProducts, isLoading } = useProductsByCategory(productCategoryId);
	const products: ProductType[] = categoryProducts ?? [];

	return (
		<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
			{isLoading
				? [1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)
				: products.slice(0, 8).map((product) => {
						const slug = convertToSlug(product.name);
						return (
							<LuxuryProductCard
								key={product.id}
								id={product.id}
								title={product.name}
								price={parseInt(product.regular_price || product.price)}
								salePrice={
									product.regular_price && parseInt(product.regular_price) > parseInt(product.price)
										? parseInt(product.price)
										: undefined
								}
								image={product.images[0]?.src}
								href={`/home-item/product/${slug}-${product.id}`}
								isSale={
									!!(product.regular_price && parseInt(product.regular_price) > parseInt(product.price))
								}
							/>
						);
					})}
		</div>
	);
};

export default RelatedProductsSection;
