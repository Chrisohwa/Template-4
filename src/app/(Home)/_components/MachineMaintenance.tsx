"use client";
import React, { useState } from "react";
import Picture from "@src/components/picture/Picture";
import { machineImage, subscribeSection } from "@public/images";

const MachineMaintenance = () => {
	const [email, setEmail] = useState("");

	return (
		<section className='w-full relative overflow-hidden bg-gray-800'>
			{/* Background image */}
			<Picture
				src={subscribeSection}
				alt='background'
				className='absolute inset-0 w-full h-full object-cover opacity-20'
			/>

			{/* dark overlay */}
			<div className='absolute inset-0 bg-gray-900/70' />

			{/* Content */}
			<div className='relative max-w-[1440px] mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
				{/* Left – text + subscribe */}
				<div className='space-y-5'>
					<h2 className='text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight'>
						Stay home &amp; get your daily
						<br />
						needs from our shop
					</h2>

					<p className='text-gray-300 text-sm sm:text-base'>
						Start Your Daily Shopping with SterlingByte Technologies Limited
					</p>

					{/* Email subscribe */}
					<form
						className='flex items-center max-w-md'
						onSubmit={(e) => e.preventDefault()}
					>
						<div className='flex items-center bg-white rounded-l-full flex-1 px-4 py-2.5'>
							<svg
								className='w-4 h-4 text-gray-400 mr-2 shrink-0'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
								/>
							</svg>
							<input
								type='email'
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder='Your email address'
								className='flex-1 outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400'
							/>
						</div>
						<button
							type='submit'
							className='bg-shop text-white font-semibold text-sm px-6 py-2.5 rounded-r-full hover:bg-shop-dark transition-colors shrink-0'
						>
							Subscribe
						</button>
					</form>
				</div>

				{/* Right – product image */}
				<div className='flex items-center justify-center'>
					<Picture
						src={machineImage}
						alt='Shop daily needs'
						className='w-full max-w-sm object-contain drop-shadow-lg'
					/>
				</div>
			</div>
		</section>
	);
};

export default MachineMaintenance;
