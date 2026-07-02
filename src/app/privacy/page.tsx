import type { Metadata } from "next";
import AppLayout from "@src/components/AppLayout";
import { CompanyName } from "@constants";
import { FiShield, FiLock, FiEye, FiMail } from "react-icons/fi";

export const metadata: Metadata = {
	title: "Privacy Policy",
	description: `How ${CompanyName} collects, uses, and protects your personal information.`,
};

const sections = [
	{
		id: "collection",
		number: "01",
		title: "Information We Collect",
		content: `When you create an account or place an order, we collect your name, email address, phone number, delivery address, and payment references. We also collect browsing data (pages visited, products viewed) to improve your shopping experience. We do not store full card numbers — payments are processed securely through our payment partners.`,
	},
	{
		id: "use",
		number: "02",
		title: "How We Use Your Information",
		content: `Your information is used solely to process orders, arrange delivery, send order updates via email or SMS, prevent fraud, and improve our services. We do not sell, rent, or share your personal data with third-party advertisers. Data shared with logistics partners is limited strictly to what is needed to fulfil your delivery.`,
	},
	{
		id: "security",
		number: "03",
		title: "Data Security",
		content: `We protect your data using industry-standard TLS encryption in transit and AES-256 encryption at rest. Access to personal data is restricted to authorised personnel only. We conduct regular security reviews and comply with the Nigeria Data Protection Regulation (NDPR). In the event of a data breach, we will notify affected users within 72 hours.`,
	},
	{
		id: "cookies",
		number: "04",
		title: "Cookies & Tracking",
		content: `We use essential cookies to keep you logged in and remember your cart. We use analytics cookies to understand how customers navigate the site so we can improve it. You can disable non-essential cookies in your browser settings at any time. We do not use cross-site tracking cookies or sell browsing data to advertisers.`,
	},
	{
		id: "rights",
		number: "05",
		title: "Your Rights",
		content: `You have the right to access, correct, or delete your personal data at any time. You may also request a copy of the data we hold about you, or object to its processing. To exercise any of these rights, email us at privacy@clearvisalimited.com with the subject line "Data Request". We will respond within 14 business days.`,
	},
	{
		id: "retention",
		number: "06",
		title: "Data Retention",
		content: `We retain your account data for as long as your account is active. Order records are kept for seven years to comply with tax and financial regulations. If you delete your account, personal identifiers are anonymised within 30 days. Analytics data is retained in aggregate, anonymised form only.`,
	},
];

const Page = () => {
	return (
		<AppLayout>
			{/* Hero */}
			<div className='bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-4'>
				<div className='max-w-3xl mx-auto text-center'>
					<div className='inline-flex items-center justify-center w-14 h-14 bg-primary/20 rounded-full mb-5'>
						<FiShield className='w-7 h-7 text-primary' />
					</div>
					<h1 className='text-3xl lg:text-4xl font-bold font-luxury mb-3 text-white'>Privacy Policy</h1>
					<p className='text-gray-400 text-sm lg:text-base max-w-xl mx-auto'>
						Last updated: May 2026 &nbsp;·&nbsp; We keep this simple and clear — your privacy matters.
					</p>
				</div>
			</div>

			<main className='max-w-3xl mx-auto px-4 py-14 pb-24'>
				{/* Trust badges */}
				<div className='grid grid-cols-3 gap-4 mb-14'>
					{[
						{ icon: FiLock, label: 'Encrypted Storage' },
						{ icon: FiEye, label: 'No Data Selling' },
						{ icon: FiShield, label: 'NDPR Compliant' },
					].map(({ icon: Icon, label }) => (
						<div key={label} className='flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl border border-gray-200 text-center'>
							<Icon className='w-5 h-5 text-primary' />
							<span className='text-xs font-semibold text-gray-700'>{label}</span>
						</div>
					))}
				</div>

				{/* Sections */}
				<div className='space-y-10'>
					{sections.map((s) => (
						<div key={s.id} className='border-l-2 border-primary/30 pl-6'>
							<div className='flex items-center gap-3 mb-2'>
								<span className='text-xs font-bold text-primary tracking-widest uppercase'>{s.number}</span>
								<h2 className='text-lg font-bold text-gray-900'>{s.title}</h2>
							</div>
							<p className='text-gray-600 text-sm leading-relaxed'>{s.content}</p>
						</div>
					))}
				</div>

				{/* Contact */}
				<div className='mt-14 bg-gray-50 rounded-2xl p-6 border border-gray-200 flex items-start gap-4'>
					<div className='w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0'>
						<FiMail className='w-5 h-5 text-primary' />
					</div>
					<div>
						<h3 className='font-semibold text-gray-900 mb-1'>Questions about your data?</h3>
						<p className='text-sm text-gray-600'>
							Contact our Data Protection Officer at{' '}
							<a href='mailto:privacy@clearvisalimited.com' className='text-primary font-medium hover:underline'>
								privacy@clearvisalimited.com
							</a>
							. We aim to respond within 14 business days.
						</p>
					</div>
				</div>
			</main>
		</AppLayout>
	);
};

export default Page;
