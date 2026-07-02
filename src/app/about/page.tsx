import AppLayout from "@src/components/AppLayout";
import Link from "next/link";

const values = [
	{
		title: "Quality First",
		description:
			"Every product on our platform is vetted for quality and authenticity. We partner only with trusted suppliers.",
	},
	{
		title: "Customer Obsessed",
		description:
			"From browsing to delivery, we build every experience around customer satisfaction.",
	},
	{
		title: "Transparent Pricing",
		description:
			"No hidden fees, no surprises. What you see is what you pay — always.",
	},
	{
		title: "Fast & Reliable",
		description:
			"With our logistics network, orders reach you quickly and safely across Nigeria.",
	},
];

const page = () => {
	return (
		<AppLayout>
			{/* Hero */}
			<section className='bg-gradient-to-br from-primary/5 to-gray-100 py-20 lg:py-28'>
				<div className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<p className='text-primary font-semibold tracking-widest uppercase text-sm mb-4'>
						Our Story
					</p>
					<h1 className='text-4xl lg:text-6xl font-luxury font-bold text-gray-900 mb-6'>
						About SterlingByte Technologies Limited
					</h1>
					<p className='text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed'>
						SterlingByte Technologies Limited is a leading computer and technology retailer in
						Nigeria, offering a wide range of laptops, desktop computers, peripherals,
						and software products from globally trusted brands.
					</p>
				</div>
			</section>

			{/* Mission */}
			<section className='py-16 lg:py-24'>
				<div className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='grid lg:grid-cols-2 gap-12 items-center'>
						<div>
							<p className='text-primary font-semibold tracking-widest uppercase text-sm mb-4'>
								What We Do
							</p>
							<h2 className='text-3xl lg:text-4xl font-luxury font-bold text-gray-900 mb-6'>
								Premium Tech for Every Workspace
							</h2>
							<p className='text-gray-600 leading-relaxed mb-6'>
								We offer an extensive catalogue spanning Laptops &amp; Notebooks,
								Desktop Computers, Monitors &amp; Displays, Keyboards &amp; Mice,
								Printers &amp; Scanners, Storage &amp; Drives, Software &amp; Licenses,
								and Networking &amp; Connectivity equipment.
							</p>
							<p className='text-gray-600 leading-relaxed mb-8'>
								Our mission is simple: connect Nigerian professionals and businesses
								with premium-quality computers and technology at fair prices, backed
								by exceptional after-sales support.
							</p>
							<Link
								href='/category'
								className='inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-200 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300'
							>
								Browse Our Products
							</Link>
						</div>

						<div className='grid grid-cols-2 gap-4'>
							{values.map((v) => (
								<div
									key={v.title}
									className='bg-gray-50 rounded-lg p-6 border border-gray-100 hover:border-primary/30 hover:shadow-card-hover transition-all duration-300'
								>
									<div className='w-8 h-8 bg-primary rounded-full flex items-center justify-center mb-4'>
										<span className='text-white text-sm font-bold'>✓</span>
									</div>
									<h3 className='font-semibold text-gray-900 mb-2 text-base'>
										{v.title}
									</h3>
									<p className='text-sm text-gray-500 leading-relaxed'>
										{v.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className='bg-gradient-to-r from-primary to-primary-200 py-16'>
				<div className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<h2 className='text-3xl lg:text-4xl font-luxury font-bold text-white mb-4'>
						Ready to Shop?
					</h2>
					<p className='text-white/80 text-lg mb-8 max-w-xl mx-auto'>
						Explore our full range of laptops, computers, peripherals, and software
						with fast delivery across Nigeria.
					</p>
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						<Link
							href='/category'
							className='px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors'
						>
							Shop Now
						</Link>
						<Link
							href='/contact-us'
							className='px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors'
						>
							Contact Us
						</Link>
					</div>
				</div>
			</section>
		</AppLayout>
	);
};

export default page;
