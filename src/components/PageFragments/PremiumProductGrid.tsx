'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
	FiFilter,
	FiChevronDown,
	FiX,
	FiGrid,
	FiList,
} from 'react-icons/fi';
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

interface PremiumProductGridProps {
	products: Product[];
	categories?: string[];
	title?: string;
	showFilters?: boolean;
	showSortOptions?: boolean;
	gridCols?: number;
	onProductClick?: (product: Product) => void;
	onAddToCart?: (product: Product) => void;
	onWishlist?: (product: Product) => void;
}

type SortOption = 'newest' | 'popular' | 'price-low' | 'price-high' | 'rating';

const PremiumProductGrid: React.FC<PremiumProductGridProps> = ({
	products,
	categories = [],
	title = 'Featured Products',
	showFilters = true,
	showSortOptions = true,
	gridCols = 4,
	onProductClick,
	onAddToCart,
	onWishlist,
}) => {
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
	const [priceRange, setPriceRange] = useState<[number, number]>([0, Infinity]);
	const [sortBy, setSortBy] = useState<SortOption>('newest');
	const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
	const [showMobileFilters, setShowMobileFilters] = useState(false);

	const maxProductPrice = useMemo(
		() => (products.length > 0 ? Math.ceil(Math.max(...products.map((p) => p.salePrice ?? p.price)) * 1.1) : 10000),
		[products],
	);

	// Filter and sort products
	const filteredAndSortedProducts = useMemo(() => {
		let filtered = products;

		// Category filter
		if (selectedCategory) {
			filtered = filtered.filter((p) => p.category === selectedCategory);
		}

		// Price range filter
		filtered = filtered.filter(
			(p) =>
				(p.salePrice || p.price) >= priceRange[0] &&
				(p.salePrice || p.price) <= priceRange[1]
		);

		// Sort
		const sorted = [...filtered].sort((a, b) => {
			switch (sortBy) {
				case 'price-low':
					return (a.salePrice || a.price) - (b.salePrice || b.price);
				case 'price-high':
					return (b.salePrice || b.price) - (a.salePrice || a.price);
				case 'rating':
					return (b.rating || 0) - (a.rating || 0);
				case 'popular':
					return (b.reviews || 0) - (a.reviews || 0);
				case 'newest':
				default:
					return 0;
			}
		});

		return sorted;
	}, [products, selectedCategory, priceRange, sortBy]);

	const getGridColsClass = () => {
		if (viewMode === 'list') return 'grid-cols-1';
		return {
			2: 'grid-cols-2 lg:grid-cols-2',
			3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
			4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
		}[gridCols] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
	};

	return (
		<section className='py-12 lg:py-16'>
			<div className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8'>
				{/* Header */}
				<div className='mb-8 lg:mb-12'>
					<h2 className='text-3xl lg:text-4xl font-luxury font-bold text-gray-900 mb-2'>
						{title}
					</h2>
					<p className='text-gray-500'>
						Showing {filteredAndSortedProducts.length} products
					</p>
				</div>

				{/* Filters & Sort Bar */}
				<div className='flex items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200'>
					{/* Filters Button (Mobile) */}
					<button
						onClick={() => setShowMobileFilters(!showMobileFilters)}
						className='lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold text-sm'
					>
						<FiFilter className='w-4 h-4' />
						Filters
					</button>

					{/* Sort Options */}
					{showSortOptions && (
						<div className='flex items-center gap-2 ml-auto'>
							<span className='text-sm text-gray-600 hidden sm:inline'>
								Sort by:
							</span>
							<div className='relative'>
								<select
									value={sortBy}
									onChange={(e) => setSortBy(e.target.value as SortOption)}
									className='appearance-none px-4 py-2 pr-10 border border-gray-300 rounded-lg hover:border-primary focus:outline-none focus:border-primary bg-white text-sm cursor-pointer'
								>
									<option value='newest'>Newest</option>
									<option value='popular'>Popular</option>
									<option value='price-low'>Price: Low to High</option>
									<option value='price-high'>Price: High to Low</option>
									<option value='rating'>Highest Rated</option>
								</select>
								<FiChevronDown className='absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-500' />
							</div>
						</div>
					)}

					{/* View Mode Toggle */}
					<div className='hidden sm:flex items-center gap-2 border border-gray-300 rounded-lg p-1'>
						<button
							onClick={() => setViewMode('grid')}
							className={`p-2 rounded transition-colors ${
								viewMode === 'grid'
									? 'bg-primary text-white'
									: 'text-gray-600 hover:text-gray-900'
							}`}
						>
							<FiGrid className='w-4 h-4' />
						</button>
						<button
							onClick={() => setViewMode('list')}
							className={`p-2 rounded transition-colors ${
								viewMode === 'list'
									? 'bg-primary text-white'
									: 'text-gray-600 hover:text-gray-900'
							}`}
						>
							<FiList className='w-4 h-4' />
						</button>
					</div>
				</div>

				{/* Main Content */}
				<div className='flex gap-8'>
					{/* Sidebar Filters (Desktop) */}
					{showFilters && (
						<aside className='hidden lg:block w-64 flex-shrink-0'>
							<div className='sticky top-32 space-y-8'>
								{/* Category Filter */}
								{categories.length > 0 && (
									<div>
										<h3 className='font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200'>
											Categories
										</h3>
										<div className='space-y-3'>
											<button
												onClick={() => setSelectedCategory(null)}
												className={`block text-sm transition-colors ${
													selectedCategory === null
														? 'text-primary font-semibold'
														: 'text-gray-600 hover:text-primary'
												}`}
											>
												All Products
											</button>
											{categories.map((cat) => (
												<button
													key={cat}
													onClick={() => setSelectedCategory(cat)}
													className={`block text-sm transition-colors ${
														selectedCategory === cat
															? 'text-primary font-semibold'
															: 'text-gray-600 hover:text-primary'
													}`}
												>
													{cat}
												</button>
											))}
										</div>
									</div>
								)}

								{/* Price Range Filter */}
								<div>
									<h3 className='font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200'>
										Price Range
									</h3>
									<div className='space-y-4'>
										<div>
											<label className='text-xs text-gray-600 block mb-1'>
												Min: ${priceRange[0]}
											</label>
											<input
												type='range'
												min='0'
												max={maxProductPrice}
												value={priceRange[0]}
												onChange={(e) =>
													setPriceRange([
														parseInt(e.target.value),
														priceRange[1],
													])
												}
												className='w-full slider-thumb'
											/>
										</div>
										<div>
											<label className='text-xs text-gray-600 block mb-1'>
												Max: {priceRange[1] === Infinity ? 'Any' : `$${priceRange[1]}`}
											</label>
											<input
												type='range'
												min='0'
												max={maxProductPrice}
												value={priceRange[1] === Infinity ? maxProductPrice : priceRange[1]}
												onChange={(e) =>
													setPriceRange([
														priceRange[0],
														parseInt(e.target.value),
													])
												}
												className='w-full slider-thumb'
											/>
										</div>
									</div>
								</div>

								{/* Reset Filters */}
								{(selectedCategory || priceRange[0] > 0 || priceRange[1] < maxProductPrice) && (
									<button
										onClick={() => {
											setSelectedCategory(null);
											setPriceRange([0, Infinity]);
										}}
										className='w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold text-sm transition-colors'
									>
										Reset Filters
									</button>
								)}
							</div>
						</aside>
					)}

					{/* Mobile Filters Modal */}
					{showMobileFilters && showFilters && (
						<div className='fixed inset-0 z-40 bg-black/50 lg:hidden' onClick={() => setShowMobileFilters(false)}>
							<div
								className='absolute right-0 top-0 bottom-0 w-80 bg-white shadow-lg overflow-y-auto animate-slide-in-left'
								onClick={(e) => e.stopPropagation()}
							>
								<div className='p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white'>
									<h3 className='font-semibold text-gray-900'>Filters</h3>
									<button onClick={() => setShowMobileFilters(false)}>
										<FiX className='w-5 h-5' />
									</button>
								</div>

								<div className='p-4 space-y-6'>
									{/* Category Filter */}
									{categories.length > 0 && (
										<div>
											<h4 className='font-semibold text-gray-900 mb-3'>
												Categories
											</h4>
											<div className='space-y-2'>
												<button
													onClick={() => {
														setSelectedCategory(null);
														setShowMobileFilters(false);
													}}
													className={`block text-sm transition-colors ${
														selectedCategory === null
															? 'text-primary font-semibold'
															: 'text-gray-600'
													}`}
												>
													All Products
												</button>
												{categories.map((cat) => (
													<button
														key={cat}
														onClick={() => {
															setSelectedCategory(cat);
															setShowMobileFilters(false);
														}}
														className={`block text-sm transition-colors ${
															selectedCategory === cat
																? 'text-primary font-semibold'
																: 'text-gray-600'
														}`}
													>
														{cat}
													</button>
												))}
											</div>
										</div>
									)}

									{/* Price Range Filter */}
									<div>
										<h4 className='font-semibold text-gray-900 mb-3'>
											Price Range
										</h4>
										<div className='space-y-3'>
											<input
												type='range'
												min='0'
												max={maxProductPrice}
												value={priceRange[0]}
												onChange={(e) =>
													setPriceRange([
														parseInt(e.target.value),
														priceRange[1],
													])
												}
												className='w-full slider-thumb'
											/>
											<input
												type='range'
												min='0'
												max={maxProductPrice}
												value={priceRange[1]}
												onChange={(e) =>
													setPriceRange([
														priceRange[0],
														parseInt(e.target.value),
													])
												}
												className='w-full slider-thumb'
											/>
											<div className='text-sm text-gray-600'>
												${priceRange[0]} - {priceRange[1] === Infinity ? 'Any' : `$${priceRange[1]}`}
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					)}

					{/* Products Grid */}
					<div className='flex-1'>
						{filteredAndSortedProducts.length > 0 ? (
							<div
								className={`grid gap-6 lg:gap-8 ${getGridColsClass()}`}
							>
								{filteredAndSortedProducts.map((product) => (
									<LuxuryProductCard
										key={product.id}
										{...product}
										onAddToCart={() => onAddToCart?.(product)}
										onWishlist={() => onWishlist?.(product)}
										onQuickView={() => onProductClick?.(product)}
									/>
								))}
							</div>
						) : (
							<div className='text-center py-16'>
								<p className='text-gray-500 text-lg mb-4'>
									No products found matching your filters
								</p>
								<button
									onClick={() => {
										setSelectedCategory(null);
										setPriceRange([0, Infinity]);
									}}
									className='px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors'
								>
									Clear Filters
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
};

export default PremiumProductGrid;
