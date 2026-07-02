import type { Metadata } from "next";
import AppLayout from "@src/components/AppLayout";
import { FiTruck, FiPackage, FiMapPin, FiClock, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
	title: "Shipping Information",
	description: "Delivery options, timelines, and shipping zones for your orders.",
};

const zones = [
	{ zone: "Lagos Mainland & Island", time: "1–2 business days", fee: "₦1,500" },
	{ zone: "Abuja (FCT)", time: "2–3 business days", fee: "₦2,500" },
	{ zone: "Port Harcourt", time: "2–3 business days", fee: "₦2,500" },
	{ zone: "Other South-West States", time: "2–4 business days", fee: "₦3,000" },
	{ zone: "North & South-East/South-South", time: "3–5 business days", fee: "₦3,500" },
	{ zone: "Remote / Less Accessible Areas", time: "5–7 business days", fee: "₦4,500" },
];

const faqs = [
	{
		q: "When does my order ship?",
		a: "Orders placed before 12:00 PM (noon) on a business day are processed the same day. Orders placed after noon or on weekends are processed the next business day.",
	},
	{
		q: "How do I track my order?",
		a: "Once your order ships, you will receive a tracking number via email and SMS. You can also view your order status in the My Orders section of your account dashboard.",
	},
	{
		q: "What if I am not available for delivery?",
		a: "Our courier will call before arriving. If you miss a delivery, they will attempt redelivery the next business day. After two failed attempts, your order is returned to our warehouse and you will be contacted to arrange re-delivery (additional fee may apply).",
	},
	{
		q: "Do you deliver to P.O. Boxes?",
		a: "No. We only deliver to physical addresses where a recipient can sign for the package.",
	},
];

const Page = () => {
	return (
		<AppLayout>
			{/* Hero */}
			<div className='bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-4'>
				<div className='max-w-3xl mx-auto text-center'>
					<div className='inline-flex items-center justify-center w-14 h-14 bg-primary/20 rounded-full mb-5'>
						<FiTruck className='w-7 h-7 text-primary' />
					</div>
					<h1 className='text-3xl lg:text-4xl font-bold font-luxury mb-3 text-white'>Shipping Information</h1>
					<p className='text-gray-400 text-sm lg:text-base max-w-xl mx-auto'>
						Fast, reliable delivery across Nigeria. Orders above ₦50,000 ship free.
					</p>
				</div>
			</div>

			<main className='max-w-4xl mx-auto px-4 py-14 pb-24'>
				{/* Key facts */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-14'>
					{[
						{ icon: FiClock, label: 'Same-day Processing', sub: 'For orders before 12 PM' },
						{ icon: FiTruck, label: 'Free Shipping', sub: 'On orders over ₦50,000' },
						{ icon: FiPackage, label: 'Secure Packaging', sub: 'Every order insured' },
						{ icon: FiMapPin, label: 'Nationwide Delivery', sub: 'All 36 states + FCT' },
					].map(({ icon: Icon, label, sub }) => (
						<div key={label} className='flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl border border-gray-200 text-center'>
							<Icon className='w-5 h-5 text-primary' />
							<span className='text-sm font-semibold text-gray-800'>{label}</span>
							<span className='text-xs text-gray-500'>{sub}</span>
						</div>
					))}
				</div>

				{/* Delivery zones table */}
				<section className='mb-14'>
					<h2 className='text-xl font-bold text-gray-900 mb-6'>Delivery Zones & Timelines</h2>
					<div className='overflow-x-auto rounded-xl border border-gray-200'>
						<table className='w-full text-sm'>
							<thead className='bg-gray-50 border-b border-gray-200'>
								<tr>
									<th className='text-left px-4 py-3 font-semibold text-gray-700'>Zone</th>
									<th className='text-left px-4 py-3 font-semibold text-gray-700'>Estimated Delivery</th>
									<th className='text-left px-4 py-3 font-semibold text-gray-700'>Shipping Fee</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-gray-200'>
								{zones.map((z) => (
									<tr key={z.zone} className='hover:bg-gray-50 transition-colors'>
										<td className='px-4 py-3 text-gray-800 font-medium'>{z.zone}</td>
										<td className='px-4 py-3 text-gray-600'>{z.time}</td>
										<td className='px-4 py-3 text-primary font-semibold'>{z.fee}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className='text-xs text-gray-500 mt-3'>
						* Timelines are estimates from the day of dispatch and exclude public holidays. Free shipping is applied automatically at checkout for qualifying orders.
					</p>
				</section>

				{/* FAQs */}
				<section className='mb-14'>
					<h2 className='text-xl font-bold text-gray-900 mb-6'>Common Questions</h2>
					<div className='space-y-4'>
						{faqs.map((faq) => (
							<div key={faq.q} className='border-l-2 border-primary/30 pl-5'>
								<h3 className='font-semibold text-gray-900 text-sm mb-1'>{faq.q}</h3>
								<p className='text-sm text-gray-600 leading-relaxed'>{faq.a}</p>
							</div>
						))}
					</div>
				</section>

				{/* Contact */}
				<div className='bg-gray-50 rounded-2xl p-6 border border-gray-200 flex items-start gap-4'>
					<div className='w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0'>
						<FiPhone className='w-5 h-5 text-primary' />
					</div>
					<div>
						<h3 className='font-semibold text-gray-900 mb-1'>Need help with a delivery?</h3>
						<p className='text-sm text-gray-600'>
							Call us on{' '}
							<a href='tel:+2340098012' className='text-primary font-medium hover:underline'>+234 (0) 098 0122</a>
							{' '}or email{' '}
							<a href='mailto:support@clearvisalimited.com' className='text-primary font-medium hover:underline'>support@clearvisalimited.com</a>
							. Available Monday – Saturday, 9 AM – 6 PM.
						</p>
					</div>
				</div>
			</main>
		</AppLayout>
	);
};

export default Page;
