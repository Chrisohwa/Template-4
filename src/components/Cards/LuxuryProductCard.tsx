'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { FiHeart, FiShoppingCart, FiEye, FiStar, FiX } from 'react-icons/fi';
import { useCart } from 'react-use-cart';
import { useCurrencyFormat } from '../Reusables/FormatMoney';

interface LuxuryProductCardProps {
	id: string | number;
	title: string;
	price: number;
	salePrice?: number;
	image: string;
	rating?: number;
	reviews?: number;
	isNew?: boolean;
	isSale?: boolean;
	badge?: string;
	href: string;
	onAddToCart?: () => void;
	onWishlist?: () => void;
	onQuickView?: () => void;
}

const LuxuryProductCard: React.FC<LuxuryProductCardProps> = ({
	id,
	title,
	price,
	salePrice,
	image,
	rating = 0,
	reviews = 0,
	isNew = false,
	isSale = false,
	badge,
	href,
	onAddToCart,
	onWishlist,
	onQuickView,
}) => {
	const { addItem } = useCart();
	const formatPrice = useCurrencyFormat();
	const [isWishlisted, setIsWishlisted] = useState(false);
	const [quickViewOpen, setQuickViewOpen] = useState(false);
	const [mounted, setMounted] = useState(false);

	useEffect(() => { setMounted(true); }, []);

	const discount = salePrice ? Math.round(((price - salePrice) / price) * 100) : 0;

	const handleAddToCart = () => {
		addItem({ id: String(id), name: title, price: salePrice ?? price, image, href });
		onAddToCart?.();
	};

	const handleWishlist = () => {
		setIsWishlisted(!isWishlisted);
		onWishlist?.();
	};

	const stars = Array.from({ length: 5 });

	return (
		<>
			<div className='product-card group'>
				{/* Image Container */}
				<div className='product-image-container relative bg-gray-100 overflow-hidden rounded-t-lg'>
					<Link href={href} className='block w-full h-full'>
						<img
							src={image || '/placeholder.jpg'}
							alt={title}
							className='product-image w-full h-full object-cover'
						/>
					</Link>

					{/* Badges */}
					<div className='absolute top-3 left-3 flex flex-col gap-2'>
						{isSale && <span className='product-badge product-badge-sale'>-{discount}%</span>}
						{isNew && <span className='product-badge product-badge-new'>NEW</span>}
						{badge && <span className='product-badge product-badge-luxury'>{badge}</span>}
					</div>

					{/* Hover Overlay — CSS group-hover, no JS state */}
					<div className='absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
						<button
							onClick={() => { setQuickViewOpen(true); onQuickView?.(); }}
							className='flex items-center justify-center w-12 h-12 rounded-full bg-white text-gray-900 hover:bg-primary hover:text-white transition-colors shadow-lg'
							title='Quick View'
						>
							<FiEye className='w-5 h-5' />
						</button>
						<button
							onClick={handleAddToCart}
							className='flex items-center justify-center w-12 h-12 rounded-full bg-white text-gray-900 hover:bg-primary hover:text-white transition-colors shadow-lg'
							title='Add to Cart'
						>
							<FiShoppingCart className='w-5 h-5' />
						</button>
						<button
							onClick={handleWishlist}
							className='flex items-center justify-center w-12 h-12 rounded-full bg-white text-gray-900 hover:bg-danger hover:text-white transition-colors shadow-lg'
							title='Add to Wishlist'
						>
							<FiHeart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
						</button>
					</div>
				</div>

				{/* Product Info */}
				<div className='p-4 lg:p-5 flex flex-col flex-grow'>
					{rating > 0 && (
						<div className='flex items-center gap-1 mb-2'>
							<div className='flex items-center gap-0.5'>
								{stars.map((_, i) => (
									<FiStar
										key={i + 1}
										className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'fill-primary text-primary' : 'text-gray-300'}`}
									/>
								))}
							</div>
							<span className='text-xs text-gray-500 ml-1'>({reviews})</span>
						</div>
					)}

					<Link href={href} className='line-clamp-2 mb-2 hover:text-primary transition-colors'>
						<h3 className='text-sm lg:text-base font-semibold text-gray-900 leading-tight'>
							{title}
						</h3>
					</Link>

					<div className='mt-auto mb-4 flex items-center gap-2'>
						{salePrice ? (
							<>
								<span className='text-lg lg:text-xl font-bold text-price'>{formatPrice(salePrice)}</span>
								<span className='text-sm text-gray-400 line-through'>{formatPrice(price)}</span>
							</>
						) : (
							<span className='text-lg lg:text-xl font-bold text-price'>{formatPrice(price)}</span>
						)}
					</div>

					<button
						onClick={handleAddToCart}
						className='hidden group-hover:block w-full px-4 py-2 bg-gradient-to-r from-primary to-primary-200 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300 animate-scale-in'
					>
						Add to Cart
					</button>
				</div>
			</div>

			{/* Quick View Modal — portal to document.body escapes card stacking context */}
			{mounted && quickViewOpen && createPortal(
				<div className='fixed inset-0 z-[300] flex items-center justify-center p-4'>
					<button
						className='absolute inset-0 w-full h-full bg-black/60 backdrop-blur-sm cursor-default'
						onClick={() => setQuickViewOpen(false)}
						onKeyDown={(e) => e.key === 'Escape' && setQuickViewOpen(false)}
						aria-label='Close quick view'
						tabIndex={0}
					/>
					<dialog
						open
						aria-label={title}
						className='relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden p-0 border-0'
					>
						<button
							onClick={() => setQuickViewOpen(false)}
							className='absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-gray-100 transition-colors shadow'
						>
							<FiX className='w-5 h-5 text-gray-700' />
						</button>

						<div className='grid sm:grid-cols-2'>
							<div className='bg-gray-100 h-72 sm:h-full'>
								<img src={image || '/placeholder.jpg'} alt={title} className='w-full h-full object-cover' />
							</div>

							<div className='p-6 flex flex-col'>
								<div className='flex gap-2 mb-3'>
									{isNew && <span className='product-badge product-badge-new'>NEW</span>}
									{isSale && <span className='product-badge product-badge-sale'>-{discount}%</span>}
									{badge && <span className='product-badge product-badge-luxury'>{badge}</span>}
								</div>

								<h2 className='text-xl font-bold text-gray-900 mb-2 leading-snug'>{title}</h2>

								{rating > 0 && (
									<div className='flex items-center gap-1 mb-4'>
										<div className='flex gap-0.5'>
											{stars.map((_, i) => (
												<FiStar
													key={i + 1}
													className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-primary text-primary' : 'text-gray-300'}`}
												/>
											))}
										</div>
										<span className='text-sm text-gray-500 ml-1'>({reviews})</span>
									</div>
								)}

								<div className='flex items-center gap-3 mb-6'>
									{salePrice ? (
										<>
											<span className='text-2xl font-bold text-price'>{formatPrice(salePrice)}</span>
											<span className='text-base text-gray-400 line-through'>{formatPrice(price)}</span>
										</>
									) : (
										<span className='text-2xl font-bold text-price'>{formatPrice(price)}</span>
									)}
								</div>

								<div className='mt-auto space-y-3'>
									<button
										onClick={() => { handleAddToCart(); setQuickViewOpen(false); }}
										className='w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-primary to-primary-200 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300'
									>
										<FiShoppingCart className='w-4 h-4' />
										Add to Cart
									</button>
									<Link
										href={href}
										className='block w-full text-center px-5 py-3 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary-light transition-colors'
										onClick={() => setQuickViewOpen(false)}
									>
										View Full Details
									</Link>
								</div>
							</div>
						</div>
					</dialog>
				</div>,
				document.body
			)}
		</>
	);
};

export default LuxuryProductCard;
