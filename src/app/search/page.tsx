"use client";
import React, { Suspense } from "react";
import AppLayout from "@src/components/AppLayout";
import { useSearchParams } from "next/navigation";
import { useProductSearch } from "@src/components/lib/woocommerce";
import { transformProductForComponent } from "@src/lib/api";
import PremiumProductGrid from "@src/components/PageFragments/PremiumProductGrid";
import { FiSearch } from "react-icons/fi";

function SearchResults() {
	const searchParams = useSearchParams();
	const query = searchParams.get("q")?.trim() ?? "";

	const { data, isLoading, isError } = useProductSearch(query || undefined);

	const products = Array.isArray(data)
		? data.map(transformProductForComponent)
		: [];

	if (!query) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4'>
				<FiSearch className='w-16 h-16 text-gray-300' />
				<h2 className='text-2xl font-luxury font-bold text-gray-700'>
					What are you looking for?
				</h2>
				<p className='text-gray-500'>
					Type in the search bar above to find products.
				</p>
			</div>
		);
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[60vh]'>
				<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary' />
			</div>
		);
	}

	if (isError) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4'>
				<p className='text-gray-500 text-lg'>Something went wrong. Please try again.</p>
			</div>
		);
	}

	if (products.length === 0) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4'>
				<FiSearch className='w-16 h-16 text-gray-300' />
				<h2 className='text-2xl font-luxury font-bold text-gray-700'>
					No results for &ldquo;{query}&rdquo;
				</h2>
				<p className='text-gray-500'>
					Try a different keyword or browse our categories.
				</p>
			</div>
		);
	}

	return (
		<PremiumProductGrid
			products={products}
			title={`Results for "${query}" — ${products.length} item${products.length !== 1 ? "s" : ""}`}
			showFilters={false}
			showSortOptions={true}
			gridCols={4}
		/>
	);
}

const Page = () => {
	return (
		<AppLayout>
			<Suspense
				fallback={
					<div className='flex items-center justify-center min-h-[60vh]'>
						<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary' />
					</div>
				}
			>
				<SearchResults />
			</Suspense>
		</AppLayout>
	);
};

export default Page;
