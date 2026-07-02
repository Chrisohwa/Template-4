'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useCart } from 'react-use-cart';
import { FiShoppingBag, FiUser, FiX, FiMenu, FiHeart, FiChevronDown, FiLogOut, FiPackage } from 'react-icons/fi';
import Flag from 'react-world-flags';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setWishlistOpen } from '../Redux/Wishlist';
import { authLogout } from '../Redux/Auth';
import { setBaseCurrency, setExchangeRate } from '../Redux/Currency';
import { RootState } from '../set-up/redux/root-reducer';
import { useSelector } from 'react-redux';
import useToken from '../hooks/useToken';
import Cookies from 'js-cookie';
import { AUTH_TOKEN_KEY, AUTH_EMAIL, currencyOptions } from '@constants';
import { fetchExchangeRate } from '@utils/endpoints';

const PremiumNavigation: React.FC = () => {
	const router = useRouter();
	const pathname = usePathname();
	const dispatch = useAppDispatch();
	const { totalItems } = useCart();
	const wishlistCount = useSelector((state: RootState) => state.wishlist.items.length);
	const reduxToken = useSelector((state: RootState) => state.auth.token);
	const reduxEmail = useSelector((state: RootState) => state.auth.user?.email ?? '');
	const { token: cookieToken, email: cookieEmail } = useToken();
	const token = reduxToken || cookieToken;
	const email = reduxEmail || cookieEmail;

	const [mounted, setMounted] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [searchValue, setSearchValue] = useState('');
	const [userMenuOpen, setUserMenuOpen] = useState(false);
	const userMenuRef = useRef<HTMLDivElement>(null);
	const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
	const currencyMenuRef = useRef<HTMLDivElement>(null);
	const { baseCurrency } = useAppSelector((state) => state.currency);

	useEffect(() => { setMounted(true); }, []);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
				setUserMenuOpen(false);
			}
		};
		document.addEventListener('mousedown', handler);
		return () => document.removeEventListener('mousedown', handler);
	}, []);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (currencyMenuRef.current && !currencyMenuRef.current.contains(e.target as Node)) {
				setCurrencyMenuOpen(false);
			}
		};
		document.addEventListener('mousedown', handler);
		return () => document.removeEventListener('mousedown', handler);
	}, []);

	const handleCurrencyChange = async (code: string) => {
		const selected = currencyOptions.find((c) => c.code === code);
		if (!selected) return;
		dispatch(setBaseCurrency({ code: selected.code, symbol: selected.symbol, countryCode: selected.countryCode }));
		setCurrencyMenuOpen(false);
		if (code !== 'NGN') {
			try {
				const rate = await fetchExchangeRate('NGN', code);
				if (rate) dispatch(setExchangeRate(rate));
			} catch {
				// keep default rate of 1 on failure
			}
		} else {
			dispatch(setExchangeRate(1));
		}
	};

	const handleLogout = () => {
		Cookies.remove(AUTH_TOKEN_KEY);
		Cookies.remove(AUTH_EMAIL);
		dispatch(authLogout());
		setUserMenuOpen(false);
		setMobileMenuOpen(false);
		router.push('/');
	};

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		if (!searchValue.trim()) return;
		router.push(`/search?q=${encodeURIComponent(searchValue.trim())}`);
	};

	const userInitial = email ? email[0].toUpperCase() : 'U';
	const userDisplay = email ? email.split('@')[0] : 'Account';

	const navLinks = [
		{ label: 'Deals', href: '/category?filter=sale' },
		{ label: 'Best Sellers', href: '/category?sort=popular' },
		{ label: 'Customer Service', href: '/contact-us' },
		{ label: 'Prime', href: '/category?sort=new' },
		{ label: 'New Releases', href: '/category?sort=new' },
	];

	const isActive = (href: string) =>
		pathname === href || (href !== '/' && pathname.startsWith(href.split('?')[0]));

	return (
		<>
			{/* ── Main nav ── */}
			<nav className='sticky top-0 z-50 bg-white border-b border-gray-200'>
				<div className='max-w-[1440px] mx-auto px-4 lg:px-6'>
					<div className='flex items-center h-[60px] gap-3 lg:gap-4'>

						{/* Logo */}
						<Link href='/' className='flex-shrink-0 mr-1 lg:mr-2'>
							<img src='/images/logo.svg' alt='SterlingByte Technologies Limited' className='h-8 w-auto' />
						</Link>

						{/* Desktop nav links */}
						<div className='hidden lg:flex items-center gap-5 flex-shrink-0'>
							{navLinks.map((link) => (
								<Link
									key={link.label}
									href={link.href}
									className={`text-[13px] whitespace-nowrap transition-colors ${
										isActive(link.href)
											? 'text-gray-900 font-semibold underline underline-offset-4 decoration-amber-500'
											: 'text-gray-700 hover:text-gray-900'
									}`}
								>
									{link.label}
								</Link>
							))}
						</div>

						{/* Search bar — always visible on desktop */}
						<form
							onSubmit={handleSearch}
							className='hidden lg:flex flex-1 items-center min-w-0 border border-gray-300 overflow-hidden'
						>
							<input
								type='text'
								placeholder='Search tech devices...'
								value={searchValue}
								onChange={(e) => setSearchValue(e.target.value)}
								className='flex-1 min-w-0 h-9 px-3 text-sm text-gray-800 bg-white focus:outline-none'
							/>
							<button
								type='submit'
								className='h-9 px-5 bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors flex-shrink-0'
							>
								Search
							</button>
						</form>

						{/* Right icons */}
						<div className='flex items-center gap-0.5 ml-auto lg:ml-0 flex-shrink-0'>

							{/* Currency switcher */}
							<div ref={currencyMenuRef} className='relative hidden lg:block'>
								<button
									onClick={() => setCurrencyMenuOpen((o) => !o)}
									className='flex items-center gap-1 px-2 py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors'
									aria-label='Switch currency'
								>
									{/* @ts-ignore */}
									<Flag code={baseCurrency.countryCode} className='w-4 rounded-sm' />
									<span className='font-semibold uppercase'>{baseCurrency.code}</span>
									<FiChevronDown className={`w-3 h-3 transition-transform duration-200 ${currencyMenuOpen ? 'rotate-180' : ''}`} />
								</button>

								{currencyMenuOpen && (
									<div className='absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 shadow-lg overflow-hidden z-[200]'>
										{currencyOptions.map((c) => (
											<button
												key={c.code}
												onClick={() => handleCurrencyChange(c.code)}
												className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-xs transition-colors ${
													baseCurrency.code === c.code
														? 'bg-gray-900 text-white font-semibold'
														: 'text-gray-700 hover:bg-gray-50'
												}`}
											>
												{/* @ts-ignore */}
												<Flag code={c.countryCode} className='w-4 rounded-sm' />
												{c.code}
												<span className='ml-auto text-gray-400'>({c.symbol})</span>
											</button>
										))}
									</div>
								)}
							</div>

							{/* Wishlist */}
							<button
								onClick={() => dispatch(setWishlistOpen(true))}
								className='relative p-2 text-gray-600 hover:text-gray-900 transition-colors'
								aria-label='Wishlist'
							>
								<FiHeart className='w-[18px] h-[18px]' />
								{mounted && wishlistCount > 0 && (
									<span className='absolute top-1 right-1 bg-amber-500 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center leading-none'>
										{wishlistCount}
									</span>
								)}
							</button>

							{/* Cart */}
							<Link
								href='/cart'
								className='relative p-2 text-gray-600 hover:text-gray-900 transition-colors'
								aria-label='Cart'
							>
								<FiShoppingBag className='w-[18px] h-[18px]' />
								{mounted && totalItems > 0 && (
									<span className='absolute top-1 right-1 bg-amber-500 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center leading-none'>
										{totalItems}
									</span>
								)}
							</Link>

							{/* Account */}
							{mounted && token ? (
								<div ref={userMenuRef} className='relative hidden lg:block'>
									<button
										onClick={() => setUserMenuOpen((o) => !o)}
										className='flex items-center p-1.5 text-gray-600 hover:text-gray-900 transition-colors'
										aria-label='Account menu'
									>
										<div className='w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-bold'>
											{userInitial}
										</div>
									</button>

									{userMenuOpen && (
										<div className='absolute right-0 top-full mt-1 w-52 bg-white border border-gray-200 shadow-lg overflow-hidden z-50'>
											<div className='px-4 py-3 border-b border-gray-100'>
												<p className='text-[10px] text-gray-400 uppercase tracking-widest mb-0.5'>Signed in as</p>
												<p className='text-sm font-semibold text-gray-900 truncate'>{userDisplay}</p>
											</div>
											<Link
												href='/user/dashboard'
												onClick={() => setUserMenuOpen(false)}
												className='flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors'
											>
												<FiUser className='w-4 h-4 text-gray-400' />
												My Account
											</Link>
											<Link
												href='/user/my-orders'
												onClick={() => setUserMenuOpen(false)}
												className='flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors'
											>
												<FiPackage className='w-4 h-4 text-gray-400' />
												My Orders
											</Link>
											<button
												onClick={handleLogout}
												className='w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100'
											>
												<FiLogOut className='w-4 h-4' />
												Sign Out
											</button>
										</div>
									)}
								</div>
							) : (
								<Link
									href='/user/login'
									className='hidden lg:flex p-2 text-gray-600 hover:text-gray-900 transition-colors'
									aria-label='Sign in'
								>
									<FiUser className='w-[18px] h-[18px]' />
								</Link>
							)}

							{/* Mobile toggle */}
							<button
								onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
								className='lg:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors ml-1'
								aria-label='Menu'
							>
								{mobileMenuOpen ? <FiX className='w-5 h-5' /> : <FiMenu className='w-5 h-5' />}
							</button>
						</div>
					</div>
				</div>
			</nav>

			{/* ── Mobile menu ── */}
			{mobileMenuOpen && (
				<div
					className='fixed inset-0 z-40 bg-black/40 lg:hidden'
					onClick={() => setMobileMenuOpen(false)}
				>
					<div
						className='absolute right-0 top-0 bottom-0 w-72 bg-white overflow-y-auto'
						onClick={(e) => e.stopPropagation()}
					>
						<div className='flex items-center justify-between px-4 py-4 border-b border-gray-200'>
							<span className='text-xs font-bold text-gray-900 uppercase tracking-widest'>Menu</span>
							<button onClick={() => setMobileMenuOpen(false)} className='p-1 text-gray-500'>
								<FiX className='w-5 h-5' />
							</button>
						</div>

						{/* Mobile search */}
						<div className='px-4 py-3 border-b border-gray-100'>
							<form onSubmit={handleSearch} className='flex'>
								<input
									type='text'
									placeholder='Search tech devices…'
									value={searchValue}
									onChange={(e) => setSearchValue(e.target.value)}
									className='flex-1 px-3 py-2 border border-gray-300 text-sm focus:outline-none'
								/>
								<button
									type='submit'
									className='px-4 py-2 bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600'
								>
									Go
								</button>
							</form>
						</div>

						{/* Nav links */}
						<div className='py-1'>
							{navLinks.map((link) => (
								<Link
									key={link.label}
									href={link.href}
									onClick={() => setMobileMenuOpen(false)}
									className={`block px-4 py-3 text-sm hover:bg-gray-50 ${
										isActive(link.href) ? 'font-semibold text-gray-900' : 'text-gray-700'
									}`}
								>
									{link.label}
								</Link>
							))}
						</div>

						{/* Mobile CTA */}
						<div className='p-4 border-t border-gray-200 space-y-2'>
							{mounted && token ? (
								<>
									<div className='flex items-center gap-3 py-2'>
										<div className='w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold shrink-0'>
											{userInitial}
										</div>
										<span className='text-sm font-medium text-gray-900 truncate'>{userDisplay}</span>
									</div>
									<Link href='/user/dashboard' onClick={() => setMobileMenuOpen(false)} className='flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50'>
										<FiUser className='w-4 h-4' /> My Account
									</Link>
									<Link href='/user/my-orders' onClick={() => setMobileMenuOpen(false)} className='flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50'>
										<FiPackage className='w-4 h-4' /> My Orders
									</Link>
									<button onClick={handleLogout} className='w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50'>
										<FiLogOut className='w-4 h-4' /> Sign Out
									</button>
								</>
							) : (
								<>
									<Link href='/user/login' onClick={() => setMobileMenuOpen(false)} className='flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors'>
										<FiUser className='w-4 h-4' /> Sign In
									</Link>
									<Link href='/user/register' onClick={() => setMobileMenuOpen(false)} className='flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors'>
										Create Account
									</Link>
								</>
							)}

							<Link href='/cart' onClick={() => setMobileMenuOpen(false)} className='flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50'>
								<FiShoppingBag className='w-4 h-4' /> Cart {mounted && totalItems > 0 ? `(${totalItems})` : ''}
							</Link>

							{/* Currency row */}
							<div className='pt-3 border-t border-gray-100'>
								<p className='px-3 pb-2 text-[10px] text-gray-400 font-medium uppercase tracking-widest'>Currency</p>
								<div className='flex flex-wrap gap-2 px-3'>
									{currencyOptions.map((c) => (
										<button
											key={c.code}
											onClick={() => { handleCurrencyChange(c.code); setMobileMenuOpen(false); }}
											className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-colors ${
												baseCurrency.code === c.code
													? 'bg-gray-900 text-white border-gray-900'
													: 'border-gray-200 text-gray-700 hover:bg-gray-50'
											}`}
										>
											{/* @ts-ignore */}
											<Flag code={c.countryCode} className='w-4 rounded-sm' />
											{c.code}
										</button>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
};

export default PremiumNavigation;
