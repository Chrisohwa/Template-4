'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface HeroSlide {
	id: number;
	title: string;
	subtitle: string;
	cta: string;
	href: string;
	image: string;
	badge?: string;
}

interface LuxuryHeroSectionProps {
	slides?: HeroSlide[];
	autoplay?: boolean;
	autoplayDelay?: number;
}

const defaultSlides: HeroSlide[] = [
	{
		id: 1,
		title: 'Premium Collection',
		subtitle: 'Discover our exquisite selection of luxury items',
		cta: 'Explore Now',
		href: '/category',
		image: '/images/hero-1.jpg',
		badge: 'Summer 2024',
	},
	{
		id: 2,
		title: 'Exclusive Deals',
		subtitle: 'Up to 50% off on selected items',
		cta: 'Shop Sale',
		href: '/category?filter=sale',
		image: '/images/hero-2.jpg',
		badge: 'Limited Time',
	},
	{
		id: 3,
		title: 'New Arrivals',
		subtitle: 'Fresh styles for the season',
		cta: 'View Collection',
		href: '/category?sort=new',
		image: '/images/hero-3.jpg',
		badge: 'Just In',
	},
];

const LuxuryHeroSection: React.FC<LuxuryHeroSectionProps> = ({
	slides = defaultSlides,
	autoplay = true,
	autoplayDelay = 5000,
}) => {
	const [currentSlide, setCurrentSlide] = useState(0);
	const [isAutoplay, setIsAutoplay] = useState(autoplay);

	useEffect(() => {
		if (!isAutoplay) return;

		const interval = setInterval(() => {
			setCurrentSlide((prev) => (prev + 1) % slides.length);
		}, autoplayDelay);

		return () => clearInterval(interval);
	}, [isAutoplay, slides.length, autoplayDelay]);

	const goToSlide = (index: number) => {
		setCurrentSlide(index);
		setIsAutoplay(false);
		setTimeout(() => setIsAutoplay(true), autoplayDelay);
	};

	const nextSlide = () => {
		goToSlide((currentSlide + 1) % slides.length);
	};

	const prevSlide = () => {
		goToSlide((currentSlide - 1 + slides.length) % slides.length);
	};

	const slide = slides[currentSlide];

	return (
		<section className='relative h-[500px] lg:h-[600px] overflow-hidden rounded-lg lg:rounded-xl'>
			{/* Slides */}
			{slides.map((s, index) => (
				<div
					key={s.id}
					className={`absolute inset-0 transition-opacity duration-1000 ${
						index === currentSlide ? 'opacity-100' : 'opacity-0'
					}`}
				>
					{/* Background Image */}
					<div
						className='absolute inset-0 bg-cover bg-center'
						style={{
							backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 100%), url(${s.image})`,
						}}
					/>

					{/* Content */}
					<div className='relative h-full flex items-center justify-start'>
						<div className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full'>
							<div className='max-w-lg animate-slide-in-left'>
								{s.badge && (
									<div className='badge-luxury mb-4 inline-block'>
										{s.badge}
									</div>
								)}

								<h1 className='text-4xl lg:text-6xl font-luxury font-bold text-white mb-4 leading-tight'>
									{s.title}
								</h1>

								<p className='text-lg lg:text-xl text-gray-100 mb-8 font-light'>
									{s.subtitle}
								</p>

								<Link
									href={s.href}
									className='btn btn-luxury inline-flex items-center gap-2 hover:shadow-2xl'
								>
									{s.cta}
									<FiArrowRight className='w-5 h-5' />
								</Link>
							</div>
						</div>
					</div>
				</div>
			))}

			{/* Navigation Controls */}
			<div className='absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 z-20'>
				{slides.map((_, index) => (
					<button
						key={index}
						onClick={() => goToSlide(index)}
						className={`h-2 rounded-full transition-all duration-300 ${
							index === currentSlide
								? 'bg-primary w-8'
								: 'bg-white/50 w-2 hover:bg-white'
						}`}
						aria-label={`Go to slide ${index + 1}`}
					/>
				))}
			</div>

			{/* Arrow Navigation */}
			<button
				onClick={prevSlide}
				onMouseEnter={() => setIsAutoplay(false)}
				onMouseLeave={() => setIsAutoplay(true)}
				className='absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-all duration-300 backdrop-blur-sm'
				aria-label='Previous slide'
			>
				<FiChevronLeft className='w-6 h-6' />
			</button>

			<button
				onClick={nextSlide}
				onMouseEnter={() => setIsAutoplay(false)}
				onMouseLeave={() => setIsAutoplay(true)}
				className='absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-all duration-300 backdrop-blur-sm'
				aria-label='Next slide'
			>
				<FiChevronRight className='w-6 h-6' />
			</button>
		</section>
	);
};

export default LuxuryHeroSection;
