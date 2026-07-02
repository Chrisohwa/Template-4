'use client';

import React from 'react';
import Link from 'next/link';

interface HeroSlide {
	id: number;
	title: string;
	subtitle: string;
	cta: string;
	href: string;
	image: string;
	badge?: string;
}

interface HomeHeroSectionProps {
	slides?: HeroSlide[];
}

const HomeHeroSection: React.FC<HomeHeroSectionProps> = () => {
	return (
		<section className='w-full bg-[#F5A623] relative overflow-hidden min-h-[300px] lg:min-h-[360px]'>
			<div className='max-w-[1440px] mx-auto px-5 lg:px-8'>
				<div className='flex items-center min-h-[300px] lg:min-h-[360px] relative'>

					{/* Left: Text content */}
					<div className='flex-1 py-12 lg:py-16 z-10 max-w-[480px]'>
						{/* Trending badge */}
						<div className='inline-flex items-center bg-red-600 text-white text-[10px] font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4'>
							TRENDING NOW
						</div>

						<h1 className='text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight tracking-tight mb-3'>
							Community Top Picks
						</h1>

						<p className='text-[13px] text-gray-800 leading-relaxed max-w-[360px] mb-7'>
							Discover the tech devices our global community can&apos;t stop talking about this week.
						</p>

						<Link
							href='/category?sort=popular'
							className='inline-flex items-center bg-gray-900 text-white text-[13px] font-semibold px-6 py-3 hover:bg-black transition-colors'
						>
							Explore The List
						</Link>
					</div>

					{/* Right: 3D Cube illustration */}
					<div className='hidden lg:flex items-center justify-center absolute right-6 xl:right-16 top-0 bottom-0 w-[300px] xl:w-[360px] pointer-events-none select-none'>
						<svg
							viewBox='0 0 280 300'
							className='w-full h-full drop-shadow-2xl'
							aria-hidden='true'
						>
							{/* Top face */}
							<polygon
								points='140,28 268,98 140,168 12,98'
								fill='#FFD166'
							/>
							{/* Left face */}
							<polygon
								points='12,98 140,168 140,272 12,202'
								fill='#E8940A'
							/>
							{/* Right face */}
							<polygon
								points='268,98 140,168 140,272 268,202'
								fill='#C97A08'
							/>
							{/* Highlight line on top face */}
							<polygon
								points='140,48 245,103 140,152 35,103'
								fill='rgba(255,255,255,0.1)'
							/>
							{/* Top face text */}
							<text
								x='140'
								y='112'
								textAnchor='middle'
								fill='#C27A08'
								fontSize='11'
								fontFamily='monospace'
								letterSpacing='3'
								fontWeight='bold'
							>
								MARKETPLACE
							</text>
							<text
								x='140'
								y='126'
								textAnchor='middle'
								fill='#C27A08'
								fontSize='8'
								fontFamily='monospace'
								letterSpacing='2'
							>
								STERLINGBYTE
							</text>
							{/* Edge highlights */}
							<line x1='140' y1='168' x2='140' y2='272' stroke='rgba(255,200,50,0.3)' strokeWidth='1' />
							<line x1='140' y1='28' x2='140' y2='168' stroke='rgba(255,255,200,0.2)' strokeWidth='1' />
						</svg>
					</div>
				</div>
			</div>
		</section>
	);
};

export default HomeHeroSection;
