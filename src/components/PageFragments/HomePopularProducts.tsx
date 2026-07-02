'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useCart } from 'react-use-cart';
import { AiFillStar } from 'react-icons/ai';
import { useCurrencyFormat } from '../Reusables/FormatMoney';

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
	href: string;
}

interface HomePopularProductsProps {
	products: Product[];
	categories: string[];
}

const BADGE_LABELS = ['EXPERT PICK', 'BEST SELLER', 'DEAL ENDING SOON', 'VERIFIED'];
const BADGE_STYLES = [
	'bg-gray-900 text-white',
	'bg-gray-900 text-white',
	'bg-red-600 text-white',
	'border border-gray-300 bg-white text-gray-700',
];
const REVIEWERS = [
	{ prefix: '', name: 'Expert Review Available' },
	{ prefix: '', name: 'In-Depth Specs Guide' },
	{ prefix: '', name: 'Hands-On Tested' },
	{ prefix: '', name: "Buyer's Top Pick" },
	{ prefix: '', name: 'Best Value Award' },
	{ prefix: '', name: 'Full Comparison Available' },
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
	const { addItem, getItem, updateItem, removeItem } = useCart();
	const formatPrice = useCurrencyFormat();
	const ID = String(product.id);
	const cartItem = getItem(ID);
	const qty = cartItem?.quantity || 0;
	const discount = product.salePrice
		? Math.round(((product.price - product.salePrice) / product.price) * 100)
		: 0;

	const reviewer = REVIEWERS[index % REVIEWERS.length];
	const badgeLabel = BADGE_LABELS[index % BADGE_LABELS.length];
	const badgeStyle = BADGE_STYLES[index % BADGE_STYLES.length];

	const handleAdd = (e: React.MouseEvent) => {
		e.preventDefault();
		if (qty === 0) {
			addItem({
				id: ID,
				name: product.title,
				price: product.salePrice ?? product.price,
				quantity: 1,
				image: product.image,
				href: product.href,
			} as any);
		} else {
			updateItem(ID, { quantity: qty + 1 });
		}
	};

	const handleDecrease = (e: React.MouseEvent) => {
		e.preventDefault();
		if (qty <= 1) removeItem(ID);
		else updateItem(ID, { quantity: qty - 1 });
	};

	return (
		<div className='bg-white border border-gray-200 flex flex-col h-full'>
			{/* Image + badges */}
			<div className='relative'>
				{/* Left badge: discount */}
				{product.isSale && discount > 0 && (
					<span className='absolute top-2 left-2 z-10 bg-amber-500 text-white text-[10px] font-extrabold px-1.5 py-0.5'>
						{discount}% OFF
					</span>
				)}
				{product.isNew && !product.isSale && (
					<span className='absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-extrabold px-1.5 py-0.5'>
						NEW
					</span>
				)}
				{/* Right badge */}
				<span className={`absolute top-2 right-2 z-10 text-[9px] font-extrabold px-1.5 py-0.5 ${badgeStyle}`}>
					{badgeLabel}
				</span>

				<Link href={product.href} className='block'>
					<div className='flex items-center justify-center h-44 bg-gray-50 overflow-hidden'>
						<img
							src={product.image || '/images/placeholder.jpg'}
							alt={product.title}
							className='h-36 w-full object-contain hover:scale-105 transition-transform duration-300'
						/>
					</div>
				</Link>

				{/* Reviewer row */}
				<div className='flex items-center gap-1.5 px-3 py-2 border-t border-gray-100 bg-white'>
					<div className='w-4 h-4 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex-shrink-0 flex items-center justify-center'>
						<span className='text-white text-[7px] font-bold'>▶</span>
					</div>
					<span className='text-[10px] text-amber-600 font-medium truncate'>
						{reviewer.prefix ? `${reviewer.prefix} ${reviewer.name}` : reviewer.name}
					</span>
				</div>
			</div>

			{/* Content */}
			<div className='p-3 flex flex-col flex-1'>
				<Link
					href={product.href}
					className='text-[13px] font-medium text-gray-800 line-clamp-2 hover:text-amber-600 transition-colors leading-snug mb-2'
				>
					{product.title}
				</Link>

				{/* Price */}
				<div className='flex items-baseline gap-2 mb-1.5'>
					<span className='text-base font-extrabold text-gray-900'>
						{formatPrice(product.salePrice ?? product.price)}
					</span>
					{product.salePrice && (
						<span className='text-xs text-gray-400 line-through'>
							{formatPrice(product.price)}
						</span>
					)}
				</div>

				{/* Stars */}
				<div className='flex items-center gap-0.5 mb-3'>
					{Array.from({ length: 5 }).map((_, i) => (
						<AiFillStar
							key={i}
							className={`text-xs ${
								i < Math.floor(product.rating || 0)
									? 'text-amber-400'
									: 'text-gray-200'
							}`}
						/>
					))}
					<span className='text-[10px] text-gray-400 ml-1'>
						({product.reviews ? (product.reviews / 1000).toFixed(1) + 'k' : '0'})
					</span>
				</div>

				{/* Add to Cart */}
				<div className='mt-auto'>
					{qty === 0 ? (
						<button
							onClick={handleAdd}
							className='w-full bg-amber-500 hover:bg-amber-600 text-white text-[13px] font-semibold py-2 transition-colors'
						>
							Add to Cart
						</button>
					) : (
						<div className='flex items-center border border-amber-500 overflow-hidden'>
							<button
								onClick={handleDecrease}
								className='flex-1 py-2 text-amber-600 hover:bg-amber-50 transition-colors font-bold'
							>
								−
							</button>
							<span className='px-4 text-sm font-bold text-gray-800'>{qty}</span>
							<button
								onClick={handleAdd}
								className='flex-1 py-2 bg-amber-500 text-white font-bold hover:bg-amber-600 transition-colors'
							>
								+
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

const SkeletonCard = () => (
	<div className='bg-white border border-gray-200'>
		<div className='h-44 bg-gray-100 animate-pulse' />
		<div className='h-8 bg-white border-t border-gray-100' />
		<div className='p-3 space-y-2'>
			<div className='h-4 bg-gray-100 rounded animate-pulse' />
			<div className='h-3 bg-gray-100 rounded animate-pulse w-1/2' />
			<div className='h-5 bg-gray-100 rounded animate-pulse w-1/3' />
			<div className='h-8 bg-gray-100 rounded animate-pulse mt-3' />
		</div>
	</div>
);

const HomePopularProducts: React.FC<HomePopularProductsProps> = ({ products, categories }) => {
	const [activeTab, setActiveTab] = useState<string | null>(null);

	const displayed = useMemo(() => {
		if (!activeTab) return products.slice(0, 8);
		return products.filter((p) => p.category === activeTab).slice(0, 8);
	}, [products, activeTab]);

	const filterPills = ['All Products', ...categories.slice(0, 3), 'On Sale'];

	return (
		<section className='py-8 bg-[#FAFAF8]'>
			<div className='max-w-[1440px] mx-auto px-4 sm:px-8'>

				{/* Filter pills */}
				<div className='flex items-center flex-wrap gap-2 mb-6'>
					{filterPills.map((label, i) => {
						const isAll = i === 0;
						const isActive = isAll ? activeTab === null : activeTab === categories[i - 1];
						return (
							<button
								key={label}
								onClick={() => {
									if (isAll) setActiveTab(null);
									else if (i <= categories.length) setActiveTab(categories[i - 1] ?? null);
									else setActiveTab(null);
								}}
								className={`flex items-center gap-1 px-3.5 py-1.5 text-[12px] font-medium border transition-colors rounded-sm ${
									isActive
										? 'bg-amber-500 border-amber-500 text-white'
										: 'bg-white border-gray-300 text-gray-700 hover:border-amber-400 hover:text-amber-600'
								}`}
							>
								{label}
								{isActive && isAll && (
									<span className='ml-0.5 text-white/80 font-normal'>×</span>
								)}
							</button>
						);
					})}
				</div>

				{/* Products grid */}
				<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
					{products.length === 0
						? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
						: displayed.map((product, i) => (
								<ProductCard key={product.id} product={product} index={i} />
							))}

					{products.length > 0 && displayed.length === 0 && (
						<div className='col-span-4 py-12 text-center text-gray-400'>
							No products in this category
						</div>
					)}
				</div>
			</div>
		</section>
	);
};

export default HomePopularProducts;
