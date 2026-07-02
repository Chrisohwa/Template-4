import React from 'react';
import Link from 'next/link';

const banners = [
	{
		id: 1,
		title: 'Everyday Fresh & Clean\nwith Our Products',
		cta: 'Shop Now',
		href: '/category',
		image: '/images/category-img-banner2.png',
		bgColor: '#FFF5E0',
		dark: false,
	},
	{
		id: 2,
		title: 'Make your Breakfast\nHealthy and Easy',
		cta: 'Shop Now',
		href: '/category',
		image: '/images/category-img-banner3.png',
		bgColor: '#F3E7E7',
		dark: false,
	},
	{
		id: 3,
		title: 'The best Organic\nProducts Online',
		cta: 'Shop Now',
		href: '/category',
		image: '/images/category-img-banner4.png',
		bgColor: '#E7E8F3',
		dark: false,
	},
];

const HomeCategoryBanners: React.FC = () => {
	return (
		<section className='py-6'>
			<div className='max-w-[1440px] mx-auto px-4 sm:px-8'>
				<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
					{banners.map((banner) => (
						<div
							key={banner.id}
							className='relative overflow-hidden flex items-center justify-between p-6 min-h-[140px] rounded-sm'
							style={{ backgroundColor: banner.bgColor }}
						>
							{/* Text */}
							<div className='flex-1 pr-4'>
								<h3
									className={`text-base font-bold leading-snug whitespace-pre-line mb-3 ${
										banner.dark ? 'text-white' : 'text-gray-900'
									}`}
								>
									{banner.title}
								</h3>
								<Link
									href={banner.href}
									className='inline-block bg-shop text-white text-xs font-semibold px-4 py-1.5 rounded-sm hover:bg-shop-dark transition-colors'
								>
									{banner.cta}
								</Link>
							</div>

							{/* Image */}
							<div className='w-28 h-24 shrink-0'>
								<img
									src={banner.image}
									alt={banner.title.split('\n')[0]}
									className='w-full h-full object-contain'
								/>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default HomeCategoryBanners;
