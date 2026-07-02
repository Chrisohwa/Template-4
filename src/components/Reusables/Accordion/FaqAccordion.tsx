"use client";
import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

interface FaqItem {
	id: number;
	title: string;
	description: string;
}

const faqItems: FaqItem[] = [
	{
		id: 1,
		title: "How does the SterlingByte Technologies Limited importation process work?",
		description:
			"We operate a seamless two-phase system: First, you pay for the cost of the goods to initiate procurement. Once your cargo arrives in Nigeria, a second invoice is generated for shipping and customs clearing fees.",
	},
	{
		id: 2,
		title: "How long does it take to receive my imported items?",
		description:
			"Procurement typically takes 24–48 hours. International air freight arrives within 7–14 business days; sea freight takes 45–60 days. Track every milestone via your orders dashboard.",
	},
	{
		id: 3,
		title: "What is the required initial deposit for procurement?",
		description:
			"Our flexible plan requires a deposit of 20–40% of the goods' value. Items below ₦200,000 require 40%; premium items at ₦500,000 and above require 20–30%.",
	},
	{
		id: 4,
		title: "Do you handle nationwide delivery within Nigeria?",
		description:
			"Yes — we provide secure nationwide delivery. Once shipping and clearing fees are settled at our Lagos warehouse, items are dispatched to any state via our trusted logistics partners.",
	},
	{
		id: 5,
		title: "How do I verify my manual bank transfer?",
		description:
			"After transferring to the SterlingByte Technologies Limited corporate account, upload your receipt and Reference ID via the 'Verify Payment' button on your order page for instant admin reconciliation.",
	},
	{
		id: 6,
		title: "When are my goods released for pickup or delivery?",
		description:
			"Goods are released immediately after the final balance of goods and total shipping/clearing costs have been verified by our accounts department.",
	},
	{
		id: 7,
		title: "Are my imports covered by a warranty?",
		description:
			"Yes. All electronic and mechanical products procured through us carry a standard manufacturer's warranty, which we help facilitate in the event of a technical issue.",
	},
	{
		id: 8,
		title: "Is there a benefit to paying off my balance early?",
		description:
			"Yes. Customers who complete payments ahead of schedule may be eligible for discounts on future shipping fees or interest-free credit extensions.",
	},
	{
		id: 9,
		title: "How do I get help if my shipment is delayed?",
		description:
			"Our support team is available Monday–Saturday. Use the Support link on your invoice or contact your account officer directly for real-time updates on customs or logistics delays.",
	},
];

const FaqAccordion: React.FC = () => {
	const [openId, setOpenId] = useState<number | null>(null);

	return (
		<section className='py-16 bg-[#f5f5f3]'>
			<div className='max-w-[1440px] mx-auto px-5 lg:px-8'>
				<div className='grid lg:grid-cols-[260px_1fr] gap-12 lg:gap-16'>

					{/* Left heading */}
					<div className='lg:pt-2'>
						<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2'>FAQ</p>
						<h2 className='text-2xl font-extrabold text-gray-900 tracking-tight leading-tight'>
							Common<br />Questions
						</h2>
						<p className='text-xs text-gray-400 mt-4 leading-relaxed max-w-[200px]'>
							Can't find an answer? <br />
							<a href='/contact-us' className='underline underline-offset-2 hover:text-gray-700 transition-colors'>
								Contact us directly.
							</a>
						</p>
					</div>

					{/* Right: accordion */}
					<div>
						{faqItems.map((item) => {
							const isOpen = openId === item.id;
							return (
								<div key={item.id} className='border-t border-gray-200 last:border-b'>
									<button
										onClick={() => setOpenId(isOpen ? null : item.id)}
										className='w-full flex items-start justify-between py-5 text-left gap-6 group'
									>
										<span className={`text-sm leading-snug transition-colors ${isOpen ? 'font-semibold text-gray-900' : 'font-medium text-gray-700 group-hover:text-gray-900'}`}>
											{item.title}
										</span>
										<span className='flex-shrink-0 mt-0.5 text-gray-400'>
											{isOpen
												? <FiMinus className='w-4 h-4' />
												: <FiPlus className='w-4 h-4' />
											}
										</span>
									</button>
									{isOpen && (
										<p className='pb-6 text-sm text-gray-500 leading-relaxed pr-10'>
											{item.description}
										</p>
									)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
};

export default FaqAccordion;
