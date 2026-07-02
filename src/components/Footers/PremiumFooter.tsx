'use client';

import React from 'react';
import Link from 'next/link';
import { FiGlobe, FiShield, FiLock } from 'react-icons/fi';

const PremiumFooter: React.FC = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className='bg-[#111111] text-white'>
			<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-5'>
				<div className='flex flex-col sm:flex-row items-center justify-between gap-4'>

					{/* Left: Logo + copyright */}
					<div className='flex items-center gap-4'>
						<Link href='/' className='text-sm font-extrabold tracking-tight text-white uppercase flex-shrink-0'>
							SterlingByte Technologies
						</Link>
						<span className='text-gray-500 text-xs hidden sm:block'>|</span>
						<p className='text-[11px] text-gray-400'>
							&copy; {currentYear} SterlingByte Technologies Limited. All rights reserved.
						</p>
					</div>

					{/* Center: Links */}
					<div className='flex items-center gap-5 flex-wrap justify-center'>
						<Link href='/terms-of-use' className='text-[11px] text-gray-400 hover:text-white transition-colors whitespace-nowrap'>
							Conditions of Use
						</Link>
						<Link href='/privacy' className='text-[11px] text-gray-400 hover:text-white transition-colors whitespace-nowrap'>
							Privacy Notice
						</Link>
						<Link href='/privacy' className='text-[11px] text-gray-400 hover:text-white transition-colors whitespace-nowrap'>
							Your Ads Privacy Choices
						</Link>
					</div>

					{/* Right: Icons */}
					<div className='flex items-center gap-3'>
						<FiGlobe className='w-[18px] h-[18px] text-gray-500 hover:text-gray-300 cursor-pointer transition-colors' />
						<FiShield className='w-[18px] h-[18px] text-gray-500 hover:text-gray-300 cursor-pointer transition-colors' />
						<FiLock className='w-[18px] h-[18px] text-gray-500 hover:text-gray-300 cursor-pointer transition-colors' />
					</div>
				</div>
			</div>
		</footer>
	);
};

export default PremiumFooter;
