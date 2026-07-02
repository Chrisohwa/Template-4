'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { FiFilter, FiChevronDown, FiX, FiGrid, FiList } from 'react-icons/fi';
import LuxuryProductCard from '../Cards/LuxuryProductCard';

interface Product {
	id: string | number;
	title: string;
	price: number;
	salePrice?: number;
	image: string;
	rating?: number;
	reviews?: number;
	category?: string;
	isNew?: boolean;
	isSale?: boolean;
	badge?: string;
	href: string;
}

interface CategoryPageProps {
	categoryName: string;
	categoryDescription?: string;
	breadcrumbs?: Array<{ label: string; href: string }>;
	products: Product[];
	subcategories?: Array<{ name: string; count: number; href: string }>;
	onProductClick?: (product: Product) => void;
	hideHeader?: boolean;
}

type SortOption = 'newest' | 'popular' | 'price-low' | 'price-high' | 'rating';

const PremiumCategoryPage: React.FC<CategoryPageProps> = ({
	categoryName,
	categoryDescription = '',
	breadcrumbs = [
		{ label: 'Home', href: '/' },
		{ label: categoryName, href: '#' },
	],
	products,
	subcategories = [],
	onProductClick,
	hideHeader = false,
}) => {
	const PAGE_SIZE = 50;

	const maxProductPrice = useMemo(
		() => Math.ceil(Math.max(...products.map((p) => p.price), 0) / 10000) * 10000,
		[products],
	);

	const [sortBy, setSortBy] = useState<SortOption>('newest');
	const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
	const [showMobileFilters, setShowMobileFilters] = useState(false);
	const [filterOnSale, setFilterOnSale] = useState(false);
	const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
	const [maxPrice, setMaxPrice] = useState<number | null>(null);
	const [page, setPage] = useState(1);

	const priceLimit = maxPrice ?? maxProductPrice;

	const toggleRating = (rating: number) => {
		setSelectedRatings((prev) =>
			prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating],
		);
		setPage(1);
	};

	const sortedProducts = useMemo(() => {
		const sorted = [...products].sort((a, b) => {
			switch (sortBy) {
				case 'price-low': return (a.salePrice || a.price) - (b.salePrice || b.price);
				case 'price-high': return (b.salePrice || b.price) - (a.salePrice || a.price);
				case 'rating': return (b.rating || 0) - (a.rating || 0);
				case 'popular': return (b.reviews || 0) - (a.reviews || 0);
				default: return 0;
			}
		});

		let filtered = filterOnSale ? sorted.filter((p) => p.isSale) : sorted;
		if (selectedRatings.length > 0) {
			const minRating = Math.min(...selectedRatings);
			filtered = filtered.filter((p) => (p.rating ?? 0) >= minRating);
		}
		if (maxPrice !== null) {
			filtered = filtered.filter((p) => (p.salePrice ?? p.price) <= maxPrice);
		}
		return filtered;
	}, [products, sortBy, filterOnSale, selectedRatings, maxPrice]);

	const totalPages = Math.ceil(sortedProducts.length / PAGE_SIZE);
	const pagedProducts = sortedProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
	const startItem = sortedProducts.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
	const endItem = Math.min(page * PAGE_SIZE, sortedProducts.length);

	const gridCols = viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

	return (
		<div className='bg-white min-h-screen'>

			{!hideHeader && (
				<>
					{/* Breadcrumb */}
					<div className='border-b border-gray-100'>
						<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-3 flex items-center gap-2 text-xs text-gray-400'>
							{breadcrumbs.map((crumb, index) => (
								<React.Fragment key={index}>
									<Link href={crumb.href} className='hover:text-gray-700 transition-colors whitespace-nowrap'>
										{crumb.label}
									</Link>
									{index < breadcrumbs.length - 1 && <span>/</span>}
								</React.Fragment>
							))}
						</div>
					</div>

					{/* Page header */}
					<div className='border-b border-gray-100'>
						<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-10'>
							<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Catalog</p>
							<div className='flex items-end justify-between gap-4'>
								<h1 className='text-3xl font-extrabold text-gray-900 tracking-tight'>{categoryName}</h1>
								<span className='text-xs text-gray-400 flex-shrink-0'>
									{sortedProducts.length === 0 ? 'No products' : `${startItem}–${endItem} of ${sortedProducts.length}`}
								</span>
							</div>
							{categoryDescription && (
								<p className='text-sm text-gray-500 mt-2 max-w-xl leading-relaxed'>{categoryDescription}</p>
							)}
						</div>
					</div>

					{/* Subcategories */}
					{subcategories.length > 0 && (
						<div className='border-b border-gray-100'>
							<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-6'>
								<div className='flex flex-wrap gap-2'>
									{subcategories.map((sub) => (
										<Link
											key={sub.name}
											href={sub.href}
											className='px-4 py-2 border border-gray-200 text-xs font-semibold text-gray-600 hover:border-gray-900 hover:text-gray-900 transition-colors'
										>
											{sub.name}
										</Link>
									))}
								</div>
							</div>
						</div>
					)}
				</>
			)}

			{/* Filter / Sort toolbar */}
			<div className='sticky top-14 z-20 bg-white border-b border-gray-100'>
				<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-3 flex items-center gap-3'>
					{/* Mobile filter toggle */}
					<button
						onClick={() => setShowMobileFilters(true)}
						className='lg:hidden flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-gray-900 transition-colors'
					>
						<FiFilter className='w-3.5 h-3.5' />
						Filters
					</button>

					{hideHeader && (
						<span className='hidden lg:block text-xs text-gray-400'>
							{sortedProducts.length === 0 ? 'No products' : `${startItem}–${endItem} of ${sortedProducts.length}`}
						</span>
					)}

					<div className='ml-auto flex items-center gap-3'>
						{/* Sort */}
						<div className='relative'>
							<select
								value={sortBy}
								onChange={(e) => { setSortBy(e.target.value as SortOption); setPage(1); }}
								className='appearance-none pl-3 pr-8 py-1.5 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:border-gray-900 bg-white cursor-pointer'
							>
								<option value='newest'>Newest</option>
								<option value='popular'>Popular</option>
								<option value='price-low'>Price: Low → High</option>
								<option value='price-high'>Price: High → Low</option>
								<option value='rating'>Highest Rated</option>
							</select>
							<FiChevronDown className='absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none text-gray-400' />
						</div>

						{/* View toggle */}
						<div className='hidden sm:flex items-center gap-0.5'>
							<button
								onClick={() => setViewMode('grid')}
								className={`p-1.5 transition-colors ${viewMode === 'grid' ? 'text-gray-900' : 'text-gray-300 hover:text-gray-600'}`}
								aria-label='Grid view'
							>
								<FiGrid className='w-4 h-4' />
							</button>
							<button
								onClick={() => setViewMode('list')}
								className={`p-1.5 transition-colors ${viewMode === 'list' ? 'text-gray-900' : 'text-gray-300 hover:text-gray-600'}`}
								aria-label='List view'
							>
								<FiList className='w-4 h-4' />
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Main content */}
			<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-10'>
				<div className='flex gap-10'>

					{/* Desktop sidebar */}
					<aside className='hidden lg:block w-52 flex-shrink-0'>
						<div className='sticky top-32 space-y-7'>

							{/* Price range */}
							{maxProductPrice > 0 && (
								<div>
									<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3'>Max Price</p>
									<input
										type='range'
										min={0}
										max={maxProductPrice}
										step={5000}
										value={priceLimit}
										onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
										className='w-full accent-gray-900 cursor-pointer'
									/>
									<div className='flex justify-between mt-1.5'>
										<span className='text-[10px] text-gray-400'>₦0</span>
										<span className='text-[11px] font-semibold text-gray-700'>
											₦{priceLimit.toLocaleString()}
										</span>
									</div>
									{maxPrice !== null && (
										<button
											onClick={() => { setMaxPrice(null); setPage(1); }}
											className='mt-1 text-[10px] text-gray-400 hover:text-gray-700 underline transition-colors'
										>
											Reset
										</button>
									)}
								</div>
							)}

							<div className={maxProductPrice > 0 ? 'border-t border-gray-100 pt-7' : ''}>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3'>Rating</p>
								<div className='space-y-2.5'>
									{[5, 4, 3, 2, 1].map((rating) => (
										<label key={rating} className='flex items-center gap-2.5 cursor-pointer group'>
											<input
												type='checkbox'
												checked={selectedRatings.includes(rating)}
												onChange={() => toggleRating(rating)}
												className='w-3.5 h-3.5 border border-gray-300 accent-gray-900 cursor-pointer'
											/>
											<span className='text-xs text-gray-500 group-hover:text-gray-900 transition-colors'>
												{rating} star{rating > 1 ? 's' : ''} & up
											</span>
										</label>
									))}
								</div>
							</div>

							<div className='border-t border-gray-100 pt-7'>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3'>Availability</p>
								<label className='flex items-center gap-2.5 cursor-pointer group'>
									<input
										type='checkbox'
										checked={filterOnSale}
										onChange={(e) => { setFilterOnSale(e.target.checked); setPage(1); }}
										className='w-3.5 h-3.5 border border-gray-300 accent-gray-900 cursor-pointer'
									/>
									<span className='text-xs text-gray-500 group-hover:text-gray-900 transition-colors'>On Sale</span>
								</label>
							</div>
						</div>
					</aside>

					{/* Mobile filters drawer */}
					{showMobileFilters && (
						<div
							className='fixed inset-0 z-40 bg-black/40 lg:hidden'
							onClick={() => setShowMobileFilters(false)}
						>
							<div
								className='absolute left-0 top-0 bottom-0 w-72 bg-white overflow-y-auto'
								onClick={(e) => e.stopPropagation()}
							>
								<div className='flex items-center justify-between px-5 py-4 border-b border-gray-100'>
									<span className='text-xs font-bold text-gray-900 uppercase tracking-widest'>Filters</span>
									<button onClick={() => setShowMobileFilters(false)}>
										<FiX className='w-4 h-4 text-gray-500' />
									</button>
								</div>
								<div className='px-5 py-6 space-y-7'>
									{/* Price range */}
									{maxProductPrice > 0 && (
										<div>
											<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3'>Max Price</p>
											<input
												type='range'
												min={0}
												max={maxProductPrice}
												step={5000}
												value={priceLimit}
												onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
												className='w-full accent-gray-900 cursor-pointer'
											/>
											<div className='flex justify-between mt-1.5'>
												<span className='text-[10px] text-gray-400'>₦0</span>
												<span className='text-[11px] font-semibold text-gray-700'>
													₦{priceLimit.toLocaleString()}
												</span>
											</div>
										</div>
									)}
									<div className={maxProductPrice > 0 ? 'border-t border-gray-100 pt-7' : ''}>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3'>Rating</p>
										<div className='space-y-2.5'>
											{[5, 4, 3, 2, 1].map((rating) => (
												<label key={rating} className='flex items-center gap-2.5 cursor-pointer'>
													<input
														type='checkbox'
														checked={selectedRatings.includes(rating)}
														onChange={() => toggleRating(rating)}
														className='w-3.5 h-3.5 accent-gray-900 cursor-pointer'
													/>
													<span className='text-xs text-gray-600'>{rating} star{rating > 1 ? 's' : ''} & up</span>
												</label>
											))}
										</div>
									</div>
									<div className='border-t border-gray-100 pt-7'>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3'>Availability</p>
										<label className='flex items-center gap-2.5 cursor-pointer'>
											<input
												type='checkbox'
												checked={filterOnSale}
												onChange={(e) => { setFilterOnSale(e.target.checked); setPage(1); }}
												className='w-3.5 h-3.5 accent-gray-900 cursor-pointer'
											/>
											<span className='text-xs text-gray-600'>On Sale</span>
										</label>
									</div>
								</div>
								<div className='px-5 pb-6'>
									<button
										onClick={() => setShowMobileFilters(false)}
										className='w-full bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase py-3 hover:bg-black transition-colors'
									>
										Apply Filters
									</button>
								</div>
							</div>
						</div>
					)}

					{/* Product grid */}
					<div className='flex-1 min-w-0'>
						{pagedProducts.length > 0 ? (
							<>
								<div className={`grid gap-4 lg:gap-5 ${gridCols}`}>
									{pagedProducts.map((product) => (
										<LuxuryProductCard
											key={product.id}
											{...product}
											onQuickView={() => onProductClick?.(product)}
										/>
									))}
								</div>

								{/* Pagination */}
								{totalPages > 1 && (
									<div className='flex items-center justify-center gap-1.5 mt-14 pt-8 border-t border-gray-100'>
										<button
											onClick={() => { setPage((p) => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
											disabled={page === 1}
											className='px-4 py-2 border border-gray-200 text-xs font-semibold text-gray-600 hover:border-gray-900 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors'
										>
											Prev
										</button>

										{Array.from({ length: totalPages }, (_, i) => i + 1)
											.filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
											.reduce<(number | '…')[]>((acc, p, idx, arr) => {
												if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push('…');
												acc.push(p);
												return acc;
											}, [])
											.map((p, idx) =>
												p === '…' ? (
													<span key={`e-${idx}`} className='px-1.5 text-xs text-gray-300 select-none'>…</span>
												) : (
													<button
														key={p}
														onClick={() => { setPage(p as number); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
														className={`w-9 h-9 text-xs font-semibold transition-colors ${
															page === p
																? 'bg-gray-900 text-white'
																: 'border border-gray-200 text-gray-600 hover:border-gray-900 hover:text-gray-900'
														}`}
													>
														{p}
													</button>
												),
											)}

										<button
											onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
											disabled={page === totalPages}
											className='px-4 py-2 border border-gray-200 text-xs font-semibold text-gray-600 hover:border-gray-900 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors'
										>
											Next
										</button>
									</div>
								)}
							</>
						) : (
							<div className='text-center py-24'>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-300 mb-3'>Results</p>
								<p className='text-xl font-extrabold text-gray-900 tracking-tight mb-2'>No products found</p>
								<p className='text-sm text-gray-400'>Try adjusting your filters.</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default PremiumCategoryPage;
