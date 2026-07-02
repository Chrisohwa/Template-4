'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import { useCart } from 'react-use-cart';
import { useCurrencyFormat } from '../Reusables/FormatMoney';

interface CartItem {
	id: string | number;
	name: string;
	price: number;
	quantity: number;
	image: string;
	href?: string;
}

interface PremiumCartPageProps {
	recommendedProducts?: CartItem[];
	onCheckout?: () => void;
}

const PremiumCartPage: React.FC<PremiumCartPageProps> = ({
	recommendedProducts = [],
	onCheckout,
}) => {
	const { items, cartTotal, updateItemQuantity, removeItem } = useCart() as any;
	const formatPrice = useCurrencyFormat();
	const [promoCode, setPromoCode] = useState('');
	const [discount, setDiscount] = useState(0);

	const handlePromoCode = () => {
		if (promoCode.toUpperCase() === 'SAVE10') {
			setDiscount(cartTotal * 0.1);
		} else {
			setDiscount(0);
		}
	};

	const shipping = cartTotal > 50 ? 0 : 10;
	const tax = (cartTotal - discount) * 0.1;
	const total = cartTotal - discount + tax + shipping;

	if (items.length === 0) {
		return (
			<div className='min-h-[70vh] flex flex-col items-center justify-center px-5 py-24 border-t border-gray-100'>
				<p className='text-[10px] font-bold tracking-widest uppercase text-gray-300 mb-4'>Cart</p>
				<FiShoppingBag className='w-12 h-12 text-gray-200 mb-5' />
				<h2 className='text-2xl font-extrabold text-gray-900 tracking-tight mb-2'>Your cart is empty</h2>
				<p className='text-sm text-gray-400 mb-8'>Add something and come back.</p>
				<Link
					href='/category'
					className='inline-flex items-center gap-2 bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase px-6 py-3 hover:bg-black transition-colors'
				>
					Start Shopping <FiArrowRight className='w-3.5 h-3.5' />
				</Link>
			</div>
		);
	}

	return (
		<div className='bg-white min-h-screen'>

			{/* Breadcrumb */}
			<div className='border-b border-gray-100'>
				<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-3 flex items-center gap-2 text-xs text-gray-400'>
					<Link href='/' className='hover:text-gray-700 transition-colors'>Home</Link>
					<span>/</span>
					<span className='text-gray-700 font-medium'>Cart</span>
				</div>
			</div>

			{/* Page header */}
			<div className='border-b border-gray-100'>
				<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-8'>
					<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Review</p>
					<h1 className='text-3xl font-extrabold text-gray-900 tracking-tight'>
						Shopping Cart
						<span className='text-base font-normal text-gray-400 ml-3'>({items.length} item{items.length !== 1 ? 's' : ''})</span>
					</h1>
				</div>
			</div>

			<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-10'>
				<div className='grid lg:grid-cols-3 gap-10'>

					{/* ── Left: Cart items ── */}
					<div className='lg:col-span-2 space-y-10'>

						{/* Items list */}
						<div>
							{items.map((item: CartItem) => (
								<div key={item.id} className='flex gap-5 py-6 border-b border-gray-100 last:border-0'>
									{/* Image */}
									<Link
										href={item.href || '/category'}
										className='flex-shrink-0 w-20 h-20 bg-[#f5f5f3] overflow-hidden block'
									>
										<img
											src={item.image}
											alt={item.name}
											className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
										/>
									</Link>

									{/* Details */}
									<div className='flex-1 flex flex-col justify-between min-w-0'>
										<div>
											<Link
												href={item.href || '/category'}
												className='text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors line-clamp-2 leading-snug'
											>
												{item.name}
											</Link>
											<p className='text-[11px] text-gray-400 mt-0.5 uppercase tracking-wide'>SKU: {item.id}</p>
										</div>

										<div className='flex items-center justify-between mt-3'>
											{/* Quantity */}
											<div className='flex items-center border border-gray-200 h-8'>
												<button
													onClick={() => updateItemQuantity(item.id, Math.max(item.quantity - 1, 1))}
													className='w-8 h-full flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors'
												>
													<FiMinus className='w-3 h-3' />
												</button>
												<span className='w-9 text-center text-sm font-semibold text-gray-900'>{item.quantity}</span>
												<button
													onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
													className='w-8 h-full flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors'
												>
													<FiPlus className='w-3 h-3' />
												</button>
											</div>

											{/* Price */}
											<div className='text-right'>
												<p className='text-sm font-bold text-gray-900'>{formatPrice(item.price * item.quantity)}</p>
												<p className='text-[11px] text-gray-400'>{formatPrice(item.price)} each</p>
											</div>
										</div>
									</div>

									{/* Remove */}
									<button
										onClick={() => removeItem(item.id)}
										className='flex-shrink-0 self-start p-1.5 text-gray-300 hover:text-gray-900 transition-colors mt-0.5'
										aria-label='Remove item'
									>
										<FiTrash2 className='w-4 h-4' />
									</button>
								</div>
							))}
						</div>

						{/* Continue shopping */}
						<Link
							href='/category'
							className='inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors'
						>
							← Continue Shopping
						</Link>

						{/* You might also like */}
						{recommendedProducts.length > 0 && (
							<div className='pt-8 border-t border-gray-100'>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Suggested</p>
								<h3 className='text-base font-extrabold text-gray-900 tracking-tight mb-5'>You Might Also Like</h3>
								<div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>
									{recommendedProducts.slice(0, 3).map((product) => (
										<Link key={product.id} href={product.href || '/category'} className='group block'>
											<div className='bg-[#f5f5f3] overflow-hidden aspect-square mb-2'>
												<img
													src={product.image}
													alt={product.name}
													className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
												/>
											</div>
											<p className='text-xs font-semibold text-gray-900 group-hover:text-gray-600 transition-colors line-clamp-2 leading-snug'>
												{product.name}
											</p>
											<p className='text-xs font-bold text-gray-700 mt-1'>{formatPrice(product.price)}</p>
										</Link>
									))}
								</div>
							</div>
						)}
					</div>

					{/* ── Right: Order summary ── */}
					<div className='lg:col-span-1'>
						<div className='sticky top-28 border border-gray-200 p-6'>
							<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Summary</p>
							<h2 className='text-lg font-extrabold text-gray-900 tracking-tight mb-6'>Order Total</h2>

							{/* Line items */}
							<div className='space-y-3 mb-5'>
								<div className='flex justify-between text-sm text-gray-600'>
									<span>Subtotal</span>
									<span className='font-semibold text-gray-900'>{formatPrice(cartTotal)}</span>
								</div>
								{discount > 0 && (
									<div className='flex justify-between text-sm text-green-600'>
										<span>Promo discount</span>
										<span className='font-semibold'>−{formatPrice(discount)}</span>
									</div>
								)}
								<div className='flex justify-between text-sm text-gray-600'>
									<span>Shipping</span>
									<span className='font-semibold text-gray-900'>
										{shipping === 0 ? <span className='text-green-600'>Free</span> : formatPrice(shipping)}
									</span>
								</div>
								<div className='flex justify-between text-sm text-gray-600'>
									<span>Tax (10%)</span>
									<span className='font-semibold text-gray-900'>{formatPrice(tax)}</span>
								</div>
							</div>

							{/* Total */}
							<div className='flex justify-between items-baseline py-5 border-t border-b border-gray-100 mb-6'>
								<span className='text-sm font-bold text-gray-900'>Total</span>
								<span className='text-2xl font-extrabold text-gray-900 tracking-tight'>{formatPrice(total)}</span>
							</div>

							{/* Promo code */}
							<div className='mb-6'>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2'>Promo Code</p>
								<div className='flex'>
									<input
										type='text'
										value={promoCode}
										onChange={(e) => setPromoCode(e.target.value)}
										placeholder='Enter code'
										className='flex-1 px-3 py-2 border border-gray-200 border-r-0 text-xs text-gray-800 focus:outline-none focus:border-gray-900 placeholder-gray-300'
									/>
									<button
										onClick={handlePromoCode}
										className='px-4 py-2 bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-200 transition-colors'
									>
										Apply
									</button>
								</div>
								<p className='text-[10px] text-gray-400 mt-1.5'>Try "SAVE10"</p>
							</div>

							{/* Checkout */}
							<button
								onClick={onCheckout}
								className='w-full bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase py-4 hover:bg-black transition-colors mb-3'
							>
								Proceed to Checkout
							</button>
							<Link
								href='/category'
								className='block w-full border border-gray-200 text-gray-700 text-[11px] font-bold tracking-widest uppercase py-3 hover:border-gray-900 hover:text-gray-900 transition-colors text-center'
							>
								Continue Shopping
							</Link>

							{/* Trust signals */}
							<div className='mt-6 pt-5 border-t border-gray-100 space-y-2'>
								{['Secure checkout', 'Fast shipping', '30-day returns'].map((item) => (
									<div key={item} className='flex items-center gap-2 text-[11px] text-gray-400'>
										<span className='text-gray-900 font-bold'>✓</span>
										{item}
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PremiumCartPage;
