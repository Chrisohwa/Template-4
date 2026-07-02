'use client';

import React, { useState, useEffect } from 'react';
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

interface HomeFlashSaleProps {
	products: Product[];
}

const SALE_DISCOUNT = 45;
const SALE_DURATION_MS = (4 * 3600 + 22 * 60 + 15) * 1000;
const PRODUCT_COUNTDOWN_MS = (0 * 3600 + 44 * 60 + 2) * 1000;

const useCountdown = (endMs: number) => {
	const [remaining, setRemaining] = useState(Math.max(0, endMs - Date.now()));

	useEffect(() => {
		const tick = () => setRemaining(Math.max(0, endMs - Date.now()));
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	}, [endMs]);

	const h = Math.floor(remaining / 3600000);
	const m = Math.floor((remaining % 3600000) / 60000);
	const s = Math.floor((remaining % 60000) / 1000);
	return {
		display: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`,
		h: String(h).padStart(2, '0'),
		m: String(m).padStart(2, '0'),
		s: String(s).padStart(2, '0'),
	};
};

const FlashProductCard: React.FC<{ product: Product; saleEndMs: number; productEndMs: number }> = ({
	product,
	saleEndMs,
	productEndMs,
}) => {
	const { addItem, getItem, updateItem, removeItem } = useCart();
	const formatPrice = useCurrencyFormat();
	const countdown = useCountdown(productEndMs);
	const ID = String(product.id);
	const cartItem = getItem(ID);
	const qty = cartItem?.quantity || 0;

	const salePrice = product.salePrice ?? Math.round(product.price * (1 - SALE_DISCOUNT / 100));
	const originalPrice = product.price;

	const handleAdd = (e: React.MouseEvent) => {
		e.preventDefault();
		if (qty === 0) {
			addItem({ id: ID, name: product.title, price: salePrice, quantity: 1, image: product.image, href: product.href } as any);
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
		<div className='bg-white border border-gray-200 flex flex-col'>
			{/* Image */}
			<div className='relative'>
				<span className='absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-extrabold px-1.5 py-0.5'>
					{SALE_DISCOUNT}% OFF
				</span>
				<Link href={product.href} className='block'>
					<div className='flex items-center justify-center h-40 bg-gray-900 overflow-hidden'>
						<img
							src={product.image || '/images/placeholder.jpg'}
							alt={product.title}
							className='h-32 w-full object-contain opacity-90 hover:scale-105 transition-transform duration-300'
						/>
					</div>
				</Link>
			</div>

			{/* Content */}
			<div className='p-3 flex flex-col flex-1'>
				<Link
					href={product.href}
					className='text-[13px] font-medium text-gray-800 line-clamp-2 hover:text-amber-600 leading-snug mb-1.5'
				>
					{product.title}
				</Link>

				{/* Stars */}
				<div className='flex items-center gap-0.5 mb-2'>
					{Array.from({ length: 5 }).map((_, i) => (
						<AiFillStar
							key={i}
							className={`text-xs ${i < Math.floor(product.rating || 4) ? 'text-amber-400' : 'text-gray-200'}`}
						/>
					))}
					<span className='text-[10px] text-gray-400 ml-1'>
						({product.reviews ? (product.reviews / 1000).toFixed(1) + 'k' : '2.4k'})
					</span>
				</div>

				{/* Price */}
				<div className='flex items-baseline gap-2 mb-2'>
					<span className='text-base font-extrabold text-gray-900'>
						{formatPrice(salePrice)}
					</span>
					<span className='text-xs text-gray-400 line-through'>
						{formatPrice(originalPrice)}
					</span>
				</div>

				{/* Countdown row */}
				<div className='flex items-center justify-between mb-2'>
					<div className='flex items-center gap-1 text-[10px] text-red-600 font-medium'>
						<span>🔥</span>
						<span>Ends: {countdown.display}</span>
					</div>
					<div className='flex items-center gap-1.5'>
						<span className='text-[10px] text-gray-500'>Last Chance</span>
						<span className='bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5'>2 LEFT</span>
					</div>
				</div>

				{/* CTA */}
				<div className='mt-auto'>
					{qty === 0 ? (
						<button
							onClick={handleAdd}
							className='w-full bg-amber-500 hover:bg-amber-600 text-white text-[12px] font-bold py-2.5 uppercase tracking-wide transition-colors'
						>
							ADD TO CART
						</button>
					) : (
						<div className='flex items-center border border-amber-500 overflow-hidden'>
							<button onClick={handleDecrease} className='flex-1 py-2 text-amber-600 hover:bg-amber-50 font-bold'>−</button>
							<span className='px-4 text-sm font-bold text-gray-800'>{qty}</span>
							<button onClick={handleAdd} className='flex-1 py-2 bg-amber-500 text-white font-bold hover:bg-amber-600'>+</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

const HomeFlashSale: React.FC<HomeFlashSaleProps> = ({ products }) => {
	const [mounted, setMounted] = useState(false);
	const [saleEndMs] = useState(() => Date.now() + SALE_DURATION_MS);
	const [productEndMs] = useState(() => Date.now() + PRODUCT_COUNTDOWN_MS);
	const bannerCountdown = useCountdown(saleEndMs);

	useEffect(() => { setMounted(true); }, []);

	if (!products.length) return null;

	const saleProducts = products.slice(0, 8);

	return (
		<section className='py-0'>
			{/* Banner */}
			<div className='bg-[#B91C1C] px-5 lg:px-8 py-4'>
				<div className='max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3'>
					<div className='flex items-center gap-3'>
						<span className='text-white text-xl font-black'>⚡</span>
						<div>
							<p className='text-white font-extrabold text-lg leading-none tracking-wide'>
								SUPER FLASH SALE
							</p>
							<p className='text-red-200 text-xs mt-0.5 font-medium tracking-widest uppercase'>
								Tech Gadgets Liquidation &bull; Up to 85% Off
							</p>
						</div>
					</div>

					{/* Countdown */}
					<div className='flex items-center gap-2'>
						<span className='text-red-200 text-[11px] font-semibold uppercase tracking-wider mr-1'>
							Sale Ends In
						</span>
						{mounted ? (
							<div className='flex items-center gap-1'>
								<span className='bg-white text-red-700 font-extrabold text-lg px-2.5 py-1 leading-none min-w-[36px] text-center'>
									{bannerCountdown.h}
								</span>
								<span className='text-white font-bold text-lg'>:</span>
								<span className='bg-white text-red-700 font-extrabold text-lg px-2.5 py-1 leading-none min-w-[36px] text-center'>
									{bannerCountdown.m}
								</span>
								<span className='text-white font-bold text-lg'>:</span>
								<span className='bg-white text-red-700 font-extrabold text-lg px-2.5 py-1 leading-none min-w-[36px] text-center'>
									{bannerCountdown.s}
								</span>
							</div>
						) : (
							<div className='flex items-center gap-1'>
								<span className='bg-white text-red-700 font-extrabold text-lg px-2.5 py-1'>04</span>
								<span className='text-white font-bold text-lg'>:</span>
								<span className='bg-white text-red-700 font-extrabold text-lg px-2.5 py-1'>22</span>
								<span className='text-white font-bold text-lg'>:</span>
								<span className='bg-white text-red-700 font-extrabold text-lg px-2.5 py-1'>15</span>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Flash sale products */}
			<div className='bg-[#FAFAF8]'>
			<div className='max-w-[1440px] mx-auto px-4 sm:px-8 py-6'>
				<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
					{saleProducts.map((product) => (
						<FlashProductCard
							key={product.id}
							product={product}
							saleEndMs={saleEndMs}
							productEndMs={productEndMs}
						/>
					))}
				</div>
			</div>
			</div>
		</section>
	);
};

export default HomeFlashSale;
