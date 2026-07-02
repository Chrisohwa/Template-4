import type { Metadata } from "next";
import Link from "next/link";
import AppLayout from "@src/components/AppLayout";
import HomeHeroSection from "@src/components/PageFragments/HomeHeroSection";
import HomePopularProducts from "@src/components/PageFragments/HomePopularProducts";
import HomeFlashSale from "@src/components/PageFragments/HomeFlashSale";
import { transformProductForComponent, transformCategoryForComponent } from "@src/lib/api";
import { fetchFeaturedProductsDirect, fetchCategoriesDirect } from "@src/lib/server-api";
import { SEODATA } from "@constants/seoContants";

const { description, title, ogImage, keywords } = SEODATA.home;
export const metadata: Metadata = {
	title: title,
	description: description,
	keywords: keywords,
	icons: ogImage,
	openGraph: {
		images: [{ url: ogImage ?? "" }],
	},
};

const page = async () => {
	const [featuredProductsData, categoriesData] = await Promise.all([
		fetchFeaturedProductsDirect(12),
		fetchCategoriesDirect(),
	]);

	const featuredProducts = featuredProductsData.map(transformProductForComponent);
	const categories = categoriesData.slice(0, 6).map(transformCategoryForComponent);
	const categoryNames = categories.map((c: any) => c.name);

	return (
		<AppLayout>
			{/* 1. Orange hero banner */}
			<HomeHeroSection />

			{/* 2. Filter pills + best sellers grid */}
			<HomePopularProducts products={featuredProducts} categories={categoryNames} />

			{/* 3. Super flash sale section */}
			<HomeFlashSale products={featuredProducts} />

			{/* 4. Editorial sections */}
			<section className='bg-[#FAFAF8] pb-10'>
				<div className='max-w-[1440px] mx-auto px-4 sm:px-8'>
					<div className='grid grid-cols-1 lg:grid-cols-3 gap-0 border border-gray-200'>

						{/* Staff Picks card */}
						<div className='bg-[#F0F4FF] p-8 flex flex-col justify-between min-h-[240px] border-b lg:border-b-0 lg:border-r border-gray-200'>
							<div>
								<span className='inline-block text-[10px] font-bold tracking-widest uppercase text-primary mb-2'>Editor&apos;s Choice</span>
								<h3 className='text-lg font-extrabold text-gray-900 mb-2'>
									Staff Picks — Top Rated This Month
								</h3>
								<p className='text-[13px] text-gray-600 leading-relaxed max-w-[280px]'>
									Hand-selected by our team: the laptops, peripherals, and software delivering the best performance and value right now.
								</p>
							</div>
							<Link
								href='/category?sort=popular'
								className='inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-primary/80 mt-6'
							>
								View Staff Picks →
							</Link>
						</div>

						{/* Center image card */}
						<div className='relative overflow-hidden min-h-[240px] bg-gray-900'>
							<img
								src='/images/computer-office-img.png'
								alt='Tech of the year showcase'
								className='absolute inset-0 w-full h-full object-cover opacity-80'
							/>
						</div>

						{/* Browse catalogue card */}
						<div className='bg-white p-8 flex flex-col items-center justify-center text-center min-h-[240px] border-t lg:border-t-0 lg:border-l border-gray-200'>
							<div className='w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4'>
								<svg viewBox='0 0 24 24' className='w-6 h-6 text-primary fill-current'>
									<path d='M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z'/>
								</svg>
							</div>
							<h3 className='text-base font-extrabold text-gray-900 mb-2'>Browse Our Catalogue</h3>
							<p className='text-[12px] text-gray-500 leading-relaxed mb-5 max-w-[200px]'>
								Explore laptops, computers, peripherals, and software all in one place.
							</p>
							<Link
								href='/category'
								className='px-5 py-2 bg-primary text-white text-[12px] font-semibold hover:bg-primary/90 transition-colors'
							>
								Shop All Products
							</Link>
						</div>
					</div>
				</div>
			</section>
		</AppLayout>
	);
};

export default page;
