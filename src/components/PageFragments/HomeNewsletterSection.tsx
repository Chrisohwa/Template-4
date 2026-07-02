'use client';

import React, { useState } from 'react';
import { FiMail } from 'react-icons/fi';
import { toast } from 'react-toastify';

const HomeNewsletterSection: React.FC = () => {
	const [email, setEmail] = useState('');
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email.trim()) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 600));
		toast.success('You\'re on the list! Welcome to the collective.');
		setEmail('');
		setLoading(false);
	};

	return (
		<section style={{ background: '#3a3633' }} className='py-16'>
			<div className='max-w-[1440px] mx-auto px-6 lg:px-8 text-center'>
				<div className='w-10 h-10 border border-gray-500 flex items-center justify-center mx-auto mb-5'>
					<FiMail className='w-4 h-4 text-gray-300' />
				</div>
				<h2 className='text-lg font-extrabold text-white uppercase tracking-widest mb-2'>
					Stay Ahead of the Curve.
				</h2>
				<p className='text-xs text-gray-400 max-w-xs mx-auto mb-8 leading-relaxed'>
					Get first access to new product drops, exclusive deals, firmware updates, and expert tech guides.
				</p>
				<form onSubmit={handleSubmit} className='flex max-w-sm mx-auto'>
					<input
						type='email'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder='Your email address'
						required
						className='flex-1 px-4 py-3 text-xs text-gray-800 bg-white focus:outline-none placeholder-gray-400'
					/>
					<button
						type='submit'
						disabled={loading}
						className='px-5 py-3 bg-white/10 border border-l-0 border-gray-600 text-white text-[11px] font-bold tracking-widest uppercase hover:bg-white/20 transition-colors disabled:opacity-60'
					>
						{loading ? '…' : 'Subscribe'}
					</button>
				</form>
			</div>
		</section>
	);
};

export default HomeNewsletterSection;
