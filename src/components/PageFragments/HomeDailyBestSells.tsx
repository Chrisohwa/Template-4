'use client';

import React, { useState } from 'react';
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
	href: string;
}

interface HomeDailyBestSellsProps {
	products: Product[];
}

type Tab = 'featured' | 'popular' | 'new';

const DealProductCard: React.FC<{ product: Product }> = ({ product }) => {
	const { addItem } = useCart();
	const formatPrice = useCurrencyFormat();

	return (
		<div className='flex flex-col bg-white border border-gray-100 overflow-hidden'>
			{/* Image */}
			<div className='relative'>
				{product.salePrice && (
					<span className='absolute top-2 left-2 bg-shop text-white text-[10px] font-bold px-1.5 py-0.5 z-10 rounded-sm'>
						Sale
					</span>
				)}
				<Link
					href={product.href}
					className='flex items-center justify-center h-40 bg-gray-50 overflow-hidden'
				>
					<img
						src={product.image || '/images/placeholder.jpg'}
						alt={product.title}
						className='h-32 w-full object-contain hover:scale-105 transition-transform duration-300'
					/>
				</Link>
			</div>

			{/* Content */}
			<div className='p-3 flex flex-col gap-1'>
				<Link
					href={product.href}
					className='text-sm font-medium text-gray-800 line-clamp-2 hover:text-shop transition-colors leading-snug'
				>
					{product.title}
				</Link>

				{/* Stars */}
				<div className='flex items-center gap-0.5'>
					{Array.from({ length: 5 }).map((_, i) => (
						<AiFillStar
							key={i}
							className={`text-xs ${
								i < Math.floor(product.rating || 0)
									? 'text-yellow-400'
									: 'text-gray-200'
							}`}
						/>
					))}
				</div>

				{/* Price */}
				<div className='flex items-center gap-2'>
					<span className='text-sm font-bold text-shop'>
						{formatPrice(product.salePrice ?? product.price)}
					</span>
					{product.salePrice && (
						<span className='text-xs text-gray-400 line-through'>
							{formatPrice(product.price)}
						</span>
					)}
				</div>

				<p className='text-[10px] text-gray-400'>Sold 90/120</p>

				{/* Progress bar */}
				<div className='w-full h-1 bg-gray-100 rounded-full overflow-hidden'>
					<div className='h-full bg-shop rounded-full' style={{ width: '75%' }} />
				</div>

				<button
					onClick={() =>
						addItem({
							id: String(product.id),
							name: product.title,
							price: product.salePrice ?? product.price,
							image: product.image,
							href: product.href,
						} as any)
					}
					className='mt-2 w-full bg-shop text-white text-xs font-semibold py-2 rounded-sm hover:bg-shop-dark transition-colors'
				>
					Add To Cart
				</button>
			</div>
		</div>
	);
};

const HomeDailyBestSells: React.FC<HomeDailyBestSellsProps> = ({ products }) => {
	const [activeTab, setActiveTab] = useState<Tab>('featured');

	const tabs: { key: Tab; label: string }[] = [
		{ key: 'featured', label: 'Featured' },
		{ key: 'popular', label: 'Popular' },
		{ key: 'new', label: 'New added' },
	];

	const displayed = products.slice(0, 4);

	return (
		<section className='py-6 bg-white'>
			<div className='max-w-[1440px] mx-auto px-4 sm:px-8'>
				{/* Header */}
				<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-gray-200 pb-3'>
					<h2 className='text-xl font-bold text-gray-900'>Daily Best Sells</h2>

					<div className='flex items-center gap-0.5'>
						{tabs.map((tab) => (
							<button
								key={tab.key}
								onClick={() => setActiveTab(tab.key)}
								className={`text-sm px-3 py-1.5 transition-colors ${
									activeTab === tab.key
										? 'text-shop border-b-2 border-shop font-semibold'
										: 'text-gray-500 hover:text-shop'
								}`}
							>
								{tab.label}
							</button>
						))}
					</div>
				</div>

				{/* Promo banner + product cards */}
				<div className='grid grid-cols-1 sm:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] gap-4'>
					{/* Promo banner */}
					<div
						className='relative overflow-hidden min-h-[260px] flex flex-col justify-end p-6 rounded-sm'
						style={{
							background:
								'linear-gradient(135deg, #1a1a2e 0%, #4c1d95 60%, #6d28d9 100%)',
						}}
					>
						<img
							src='/images/computer-office-img.png'
							alt='Tech products'
							className='absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity'
						/>
						<div className='relative z-10'>
							<h3 className='text-white text-2xl font-bold leading-snug mb-3'>
								Bring tech
								<br />
								into your
								<br />
								home
							</h3>
							<Link
								href='/category'
								className='inline-block bg-shop text-white text-xs font-semibold px-5 py-2 rounded-sm hover:bg-shop-dark transition-colors'
							>
								Shop Now →
							</Link>
						</div>
					</div>

					{/* Product cards */}
					<div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
						{displayed.length > 0
							? displayed.map((product) => (
									<DealProductCard key={product.id} product={product} />
								))
							: Array.from({ length: 4 }).map((_, i) => (
									<div key={i} className='bg-white border border-gray-100'>
										<div className='h-40 bg-gray-100 animate-pulse' />
										<div className='p-3 space-y-2'>
											<div className='h-4 bg-gray-100 rounded animate-pulse' />
											<div className='h-3 bg-gray-100 rounded animate-pulse w-1/2' />
											<div className='h-3 bg-gray-100 rounded animate-pulse w-1/3' />
											<div className='h-8 bg-gray-100 rounded animate-pulse mt-2' />
										</div>
									</div>
								))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default HomeDailyBestSells;
