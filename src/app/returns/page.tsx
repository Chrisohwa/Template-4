import type { Metadata } from "next";
import AppLayout from "@src/components/AppLayout";
import Link from "next/link";
import { FiRefreshCw, FiCheckCircle, FiXCircle, FiMail, FiAlertCircle } from "react-icons/fi";

export const metadata: Metadata = {
	title: "Returns & Refunds",
	description: "Our 30-day returns policy and refund process — simple and hassle-free.",
};

const steps = [
	{
		step: "01",
		title: "Initiate your return",
		desc: 'Log in to your account, go to My Orders, and click "Return Item" on the order. Alternatively email us at returns@clearvisalimited.com with your order number.',
	},
	{
		step: "02",
		title: "Pack the item",
		desc: "Place the item in its original packaging (or equivalent protective packaging) with all accessories, tags, and the original receipt included.",
	},
	{
		step: "03",
		title: "Ship it back",
		desc: "We will arrange a pickup at no cost to you (Lagos only). For other locations, ship to our returns address and we will refund the courier cost up to ₦2,500.",
	},
	{
		step: "04",
		title: "Inspection & refund",
		desc: "Once we receive and inspect the item (1–2 business days), your refund is processed within 3–5 business days to your original payment method.",
	},
];

const eligible = [
	"Item received in wrong size, colour, or model",
	"Item is defective or damaged on arrival",
	"Item is significantly different from the product description",
	"Item was not delivered within 14 days of the expected date",
];

const notEligible = [
	"Items returned after 30 days of delivery",
	"Items that have been used, washed, or altered",
	"Items without original tags and packaging",
	"Perishable goods, intimate apparel, and digital products",
	"Items purchased during final-sale or clearance promotions",
];

const Page = () => {
	return (
		<AppLayout>
			{/* Hero */}
			<div className='bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-4'>
				<div className='max-w-3xl mx-auto text-center'>
					<div className='inline-flex items-center justify-center w-14 h-14 bg-primary/20 rounded-full mb-5'>
						<FiRefreshCw className='w-7 h-7 text-primary' />
					</div>
					<h1 className='text-3xl lg:text-4xl font-bold font-luxury mb-3 text-white'>Returns & Refunds</h1>
					<p className='text-gray-400 text-sm lg:text-base max-w-xl mx-auto'>
						Not happy with your order? We offer a straightforward 30-day returns policy.
					</p>
				</div>
			</div>

			<main className='max-w-4xl mx-auto px-4 py-14 pb-24'>
				{/* Summary bar */}
				<div className='bg-primary/5 border border-primary/20 rounded-xl p-5 mb-14 flex items-start gap-3'>
					<FiAlertCircle className='w-5 h-5 text-primary shrink-0 mt-0.5' />
					<p className='text-sm text-gray-700 leading-relaxed'>
						<strong>30-day returns window</strong> — Items must be returned within 30 days of the delivery date.
						Refunds are issued to the original payment method within 5 business days of us receiving the return.
					</p>
				</div>

				{/* How to return */}
				<section className='mb-14'>
					<h2 className='text-xl font-bold text-gray-900 mb-8'>How to Return an Item</h2>
					<div className='grid md:grid-cols-2 gap-6'>
						{steps.map((s) => (
							<div key={s.step} className='flex gap-4'>
								<div className='w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shrink-0'>
									{s.step}
								</div>
								<div>
									<h3 className='font-semibold text-gray-900 text-sm mb-1'>{s.title}</h3>
									<p className='text-sm text-gray-600 leading-relaxed'>{s.desc}</p>
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Eligible / Not eligible */}
				<div className='grid md:grid-cols-2 gap-6 mb-14'>
					<section className='bg-green-50 border border-green-200 rounded-xl p-6'>
						<div className='flex items-center gap-2 mb-4'>
							<FiCheckCircle className='w-5 h-5 text-green-600' />
							<h2 className='font-bold text-gray-900'>Eligible for Return</h2>
						</div>
						<ul className='space-y-2'>
							{eligible.map((item) => (
								<li key={item} className='flex items-start gap-2 text-sm text-gray-700'>
									<span className='w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0' />
									{item}
								</li>
							))}
						</ul>
					</section>

					<section className='bg-red-50 border border-red-200 rounded-xl p-6'>
						<div className='flex items-center gap-2 mb-4'>
							<FiXCircle className='w-5 h-5 text-red-500' />
							<h2 className='font-bold text-gray-900'>Not Eligible for Return</h2>
						</div>
						<ul className='space-y-2'>
							{notEligible.map((item) => (
								<li key={item} className='flex items-start gap-2 text-sm text-gray-700'>
									<span className='w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0' />
									{item}
								</li>
							))}
						</ul>
					</section>
				</div>

				{/* Contact */}
				<div className='bg-gray-50 rounded-2xl p-6 border border-gray-200 flex flex-col sm:flex-row items-start gap-4'>
					<div className='w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0'>
						<FiMail className='w-5 h-5 text-primary' />
					</div>
					<div className='flex-1'>
						<h3 className='font-semibold text-gray-900 mb-1'>Need to start a return?</h3>
						<p className='text-sm text-gray-600 mb-3'>
							Email us at{' '}
							<a href='mailto:returns@clearvisalimited.com' className='text-primary font-medium hover:underline'>returns@clearvisalimited.com</a>
							{' '}with your order number and reason for return, or manage it directly from your account.
						</p>
						<Link
							href='/user/my-orders'
							className='inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 transition-colors'
						>
							<FiRefreshCw className='w-4 h-4' />
							Go to My Orders
						</Link>
					</div>
				</div>
			</main>
		</AppLayout>
	);
};

export default Page;
