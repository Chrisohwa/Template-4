"use client";
import React, { useState } from "react";
import AppLayout from "@src/components/AppLayout";
import Link from "next/link";
import {
	FiFileText,
	FiShield,
	FiTruck,
	FiRefreshCw,
	FiCheck,
	FiX,
	FiMail,
} from "react-icons/fi";

const TABS = [
	{ id: "terms", label: "Terms of Use", icon: FiFileText },
	{ id: "privacy", label: "Privacy Policy", icon: FiShield },
	{ id: "delivery", label: "Delivery & Returns", icon: FiTruck },
	{ id: "refund", label: "Refund Policy", icon: FiRefreshCw },
] as const;

type TabId = (typeof TABS)[number]["id"];

/* ─── Section wrapper ─── */
const Section = ({ number, title, children }: { number: string; title: string; children: React.ReactNode }) => (
	<div className='border-l-2 border-primary/30 pl-6'>
		<div className='flex items-center gap-3 mb-2'>
			<span className='text-xs font-bold text-primary tracking-widest uppercase'>{number}</span>
			<h2 className='text-base lg:text-lg font-bold text-gray-900'>{title}</h2>
		</div>
		<div className='text-gray-600 text-sm leading-relaxed space-y-3'>{children}</div>
	</div>
);

/* ─── Bullet list ─── */
const BulletList = ({ items }: { items: { label: string; text: string }[] }) => (
	<ul className='space-y-3 mt-2'>
		{items.map((item) => (
			<li key={item.label} className='flex items-start gap-2'>
				<span className='w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0' />
				<span><strong className='text-gray-800'>{item.label}:</strong> {item.text}</span>
			</li>
		))}
	</ul>
);

/* ═══════════════════════════════════════════════════════════
   TAB CONTENT
═══════════════════════════════════════════════════════════ */

const TermsContent = () => (
	<div className='space-y-10'>
		<p className='text-gray-600 text-sm leading-relaxed'>
			By accessing and using the SterlingByte Technologies Limited platform — including our website and mobile experience — you agree to
			be bound by the following terms. Please read them carefully before placing an order.
			Last updated: <strong>May 2026</strong>.
		</p>

		<Section number='01' title='Use of the Platform'>
			<p>You must be at least 18 years old to create an account or place an order. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. You agree not to use the platform for unlawful purposes or in a way that could damage, disable, or impair the service.</p>
		</Section>

		<Section number='02' title='Orders & Pricing'>
			<p>All orders are subject to product availability. We reserve the right to refuse or cancel any order for reasons including pricing errors, suspected fraud, or stock limitations. Prices are displayed in Nigerian Naira (₦) and are inclusive of VAT where applicable. We reserve the right to adjust prices at any time without prior notice.</p>
		</Section>

		<Section number='03' title='Payments'>
			<p>We accept Mastercard, Visa, and bank transfers processed via Paystack. Payment must be made in full at the time of purchase. We do not store card numbers — all payment processing is handled by our PCI-DSS compliant payment partner. In the event of a payment failure, your order will not be confirmed.</p>
		</Section>

		<Section number='04' title='Intellectual Property'>
			<p>All content on this platform — including product images, copy, logos, and the SterlingByte Technologies Limited brand — is the intellectual property of SterlingByte Technologies Limited or its licensors. You may not reproduce, distribute, or commercially exploit any content from this platform without express written permission.</p>
		</Section>

		<Section number='05' title='Limitation of Liability'>
			<p>To the fullest extent permitted by law, SterlingByte Technologies Limited is not liable for any indirect, incidental, or consequential damages arising from your use of the platform or any product purchased through it. Our total liability for any claim arising out of a purchase shall not exceed the amount paid for that specific order.</p>
		</Section>

		<Section number='06' title='Governing Law'>
			<p>These terms are governed by the laws of the Federal Republic of Nigeria. Any disputes arising from these terms or your use of the platform shall be subject to the exclusive jurisdiction of the courts of Lagos State, Nigeria.</p>
		</Section>

		<Section number='07' title='Changes to These Terms'>
			<p>We may update these terms from time to time. Continued use of the platform after changes are published constitutes acceptance of the new terms. We will notify registered customers of material changes via email.</p>
		</Section>

		<div className='bg-gray-50 border border-gray-200 rounded-xl p-5 flex items-start gap-3 mt-4'>
			<FiMail className='w-4 h-4 text-primary shrink-0 mt-0.5' />
			<p className='text-sm text-gray-600'>
				Questions about our terms?{" "}
				<a href='mailto:legal@clearvisalimited.com' className='text-primary font-medium hover:underline'>legal@clearvisalimited.com</a>
			</p>
		</div>
	</div>
);

const PrivacyContent = () => (
	<div className='space-y-10'>
		<p className='text-gray-600 text-sm leading-relaxed'>
			Your privacy matters to us. This policy explains what data we collect, how we use it, and the choices you have.
			We comply with the Nigeria Data Protection Regulation (NDPR).
		</p>

		<div className='grid grid-cols-3 gap-3 mb-2'>
			{[{ label: 'Encrypted Storage' }, { label: 'No Data Selling' }, { label: 'NDPR Compliant' }].map(({ label }) => (
				<div key={label} className='flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl border border-gray-200 text-center'>
					<FiShield className='w-4 h-4 text-primary' />
					<span className='text-xs font-semibold text-gray-700'>{label}</span>
				</div>
			))}
		</div>

		<Section number='01' title='Information We Collect'>
			<BulletList items={[
				{ label: "Account data", text: "Name, email address, and password (hashed) when you register." },
				{ label: "Order data", text: "Delivery address, phone number, and payment references when you place an order." },
				{ label: "Browsing data", text: "Pages visited and products viewed, used anonymously to improve the shopping experience." },
			]} />
		</Section>

		<Section number='02' title='How We Use Your Data'>
			<BulletList items={[
				{ label: "Fulfillment", text: "Processing your orders and arranging delivery." },
				{ label: "Communication", text: "Sending order confirmations, shipping updates, and support replies." },
				{ label: "Fraud prevention", text: "Detecting and preventing fraudulent transactions." },
				{ label: "Improvement", text: "Analysing anonymous usage data to improve our products and experience." },
			]} />
			<p className='mt-3'>We do not sell, rent, or share your personal data with third-party advertisers.</p>
		</Section>

		<Section number='03' title='Data Security'>
			<p>All data is transmitted over TLS and stored with AES-256 encryption at rest. Access to personal data is restricted to authorised personnel only. We conduct regular security reviews and will notify affected users within 72 hours of any confirmed data breach.</p>
		</Section>

		<Section number='04' title='Cookies'>
			<p>We use essential cookies to keep you logged in and remember your cart. Analytics cookies help us understand navigation patterns. You can disable non-essential cookies in your browser settings. We do not use cross-site tracking or advertising cookies.</p>
		</Section>

		<Section number='05' title='Your Rights'>
			<p>You have the right to access, correct, or delete your personal data at any time. Email us at{" "}
				<a href='mailto:privacy@clearvisalimited.com' className='text-primary hover:underline font-medium'>privacy@clearvisalimited.com</a>
				{" "}and we will respond within 14 business days.
			</p>
		</Section>

		<div className='text-center pt-2'>
			<Link href='/privacy' className='inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline'>
				View full Privacy Policy page →
			</Link>
		</div>
	</div>
);

const DeliveryContent = () => (
	<div className='space-y-10'>
		<p className='text-gray-600 text-sm leading-relaxed'>
			We deliver nationwide across Nigeria. Free shipping applies to orders over ₦50,000.
			Orders placed before 12:00 PM on a business day are processed the same day.
		</p>

		{/* Shipping table */}
		<Section number='01' title='Delivery Zones & Timelines'>
			<div className='overflow-x-auto rounded-xl border border-gray-200 mt-3'>
				<table className='w-full text-sm'>
					<thead className='bg-gray-50 border-b border-gray-200'>
						<tr>
							<th className='text-left px-4 py-2.5 font-semibold text-gray-700 text-xs'>Zone</th>
							<th className='text-left px-4 py-2.5 font-semibold text-gray-700 text-xs'>Estimated Delivery</th>
							<th className='text-left px-4 py-2.5 font-semibold text-gray-700 text-xs'>Fee</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-gray-200'>
						{[
							["Lagos Mainland & Island", "1–2 business days", "₦1,500"],
							["Abuja (FCT)", "2–3 business days", "₦2,500"],
							["Port Harcourt", "2–3 business days", "₦2,500"],
							["Other South-West", "2–4 business days", "₦3,000"],
							["North & South-East/SS", "3–5 business days", "₦3,500"],
							["Remote Areas", "5–7 business days", "₦4,500"],
						].map(([zone, time, fee]) => (
							<tr key={zone} className='hover:bg-gray-50'>
								<td className='px-4 py-2.5 font-medium text-gray-800 text-xs'>{zone}</td>
								<td className='px-4 py-2.5 text-gray-500 text-xs'>{time}</td>
								<td className='px-4 py-2.5 text-primary font-semibold text-xs'>{fee}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<p className='text-xs text-gray-400 mt-2'>Free shipping applied automatically on qualifying orders.</p>
		</Section>

		{/* Returns */}
		<Section number='02' title='Returns Window'>
			<p>Items may be returned within <strong>30 days</strong> of the delivery date, provided they are unused, in original packaging, and include all accessories and tags.</p>
		</Section>

		<Section number='03' title='How to Return'>
			<ol className='list-none space-y-3'>
				{[
					["Initiate", 'Log in → My Orders → click "Return Item", or email returns@clearvisalimited.com with your order number.'],
					["Pack", "Use the original packaging with all accessories and the original receipt."],
					["Ship", "We arrange a free pickup in Lagos. Other states: ship it back and we refund courier costs up to ₦2,500."],
					["Refund", "After inspection (1–2 days), your refund is processed within 3–5 business days."],
				].map(([step, desc], i) => (
					<li key={step as string} className='flex gap-3'>
						<div className='w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0'>{i + 1}</div>
						<span><strong className='text-gray-800'>{step}:</strong> {desc}</span>
					</li>
				))}
			</ol>
		</Section>

		<div className='grid sm:grid-cols-2 gap-4'>
			<div className='bg-green-50 border border-green-200 rounded-xl p-4'>
				<div className='flex items-center gap-2 mb-2'>
					<FiCheck className='w-4 h-4 text-green-600' />
					<span className='font-semibold text-gray-900 text-sm'>Eligible for Return</span>
				</div>
				<ul className='space-y-1 text-xs text-gray-700'>
					{["Wrong item received", "Defective or damaged on arrival", "Significantly misrepresented", "Not delivered within 14 days"].map(i => (
						<li key={i} className='flex items-center gap-1.5'><span className='w-1 h-1 bg-green-500 rounded-full' />{i}</li>
					))}
				</ul>
			</div>
			<div className='bg-red-50 border border-red-200 rounded-xl p-4'>
				<div className='flex items-center gap-2 mb-2'>
					<FiX className='w-4 h-4 text-red-500' />
					<span className='font-semibold text-gray-900 text-sm'>Not Eligible</span>
				</div>
				<ul className='space-y-1 text-xs text-gray-700'>
					{["Returned after 30 days", "Used, washed, or altered", "Missing tags or packaging", "Final-sale / clearance items"].map(i => (
						<li key={i} className='flex items-center gap-1.5'><span className='w-1 h-1 bg-red-400 rounded-full' />{i}</li>
					))}
				</ul>
			</div>
		</div>

		<div className='text-center'>
			<Link href='/shipping-info' className='inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline'>View full Shipping Information page →</Link>
		</div>
	</div>
);

const RefundContent = () => (
	<div className='space-y-10'>
		<p className='text-gray-600 text-sm leading-relaxed'>
			We want you to love every purchase. If something isn't right, our refund policy is designed to be fair and straightforward.
		</p>

		<Section number='01' title='Eligible for a Full Refund'>
			<BulletList items={[
				{ label: "Out of stock after payment", text: "If an item becomes unavailable after your order is confirmed, you receive a full refund." },
				{ label: "Wrong item delivered", text: "If the item you receive is materially different from what you ordered." },
				{ label: "Arrived damaged", text: "If the item arrives in an unusable condition due to transit damage." },
				{ label: "Not delivered", text: "If your order is not delivered within 14 days of the estimated date and cannot be located." },
			]} />
		</Section>

		<Section number='02' title='Non-Refundable Situations'>
			<BulletList items={[
				{ label: "Change of mind", text: "Once an order is dispatched it cannot be cancelled." },
				{ label: "Sizing", text: "Please check measurements carefully before ordering. We dispatch the exact size requested." },
				{ label: "Minor colour variance", text: "Slight differences due to photography lighting or screen calibration are not grounds for return." },
				{ label: "Used or damaged by customer", text: "Items that have been used, altered, or damaged after delivery are not eligible for a refund." },
			]} />
		</Section>

		<Section number='03' title='Refund Process'>
			<p>Once your return is received and inspected (1–2 business days), your refund is processed within <strong>3–5 business days</strong> to the original payment method. Bank transfer refunds may take an additional 2–3 business days to reflect, depending on your bank.</p>
		</Section>

		<Section number='04' title='Store Credit Option'>
			<p>If you prefer, we can issue your refund as store credit, which will be applied to your account immediately and can be used on any future order. Store credit does not expire.</p>
		</Section>

		<Section number='05' title='How to Claim'>
			<p>Email <a href='mailto:returns@clearvisalimited.com' className='text-primary font-medium hover:underline'>returns@clearvisalimited.com</a> with your order number and a description of the issue. For damage claims, please attach clear photos. We will respond within one business day.</p>
		</Section>

		<div className='text-center'>
			<Link href='/returns' className='inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline'>View full Returns & Refunds page →</Link>
		</div>
	</div>
);

/* ═══════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════ */

const Page = () => {
	const [active, setActive] = useState<TabId>("terms");
	const ActiveIcon = TABS.find((t) => t.id === active)!.icon;

	return (
		<AppLayout>
			{/* Hero */}
			<div className='bg-gradient-to-br from-gray-900 to-gray-800 text-white py-14 px-4'>
				<div className='max-w-3xl mx-auto text-center'>
					<div className='inline-flex items-center justify-center w-14 h-14 bg-primary/20 rounded-full mb-5'>
						<ActiveIcon className='w-7 h-7 text-primary' />
					</div>
					<h1 className='text-3xl lg:text-4xl font-bold font-luxury mb-2 text-white'>Legal & Policies</h1>
					<p className='text-gray-400 text-sm max-w-md mx-auto'>
						Everything you need to know about how we operate, protect your data, and handle your orders.
					</p>
				</div>
			</div>

			{/* Sticky tab bar */}
			<div className='sticky top-[64px] lg:top-[80px] z-30 bg-white border-b border-gray-200 shadow-sm'>
				<div className='max-w-4xl mx-auto px-4'>
					<div className='flex overflow-x-auto scrollbar-hide -mb-px'>
						{TABS.map(({ id, label, icon: Icon }) => (
							<button
								key={id}
								onClick={() => setActive(id)}
								className={`flex items-center gap-2 px-4 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors shrink-0 ${
									active === id
										? 'border-primary text-primary'
										: 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
								}`}
							>
								<Icon className='w-4 h-4' />
								{label}
							</button>
						))}
					</div>
				</div>
			</div>

			{/* Content */}
			<main className='max-w-3xl mx-auto px-4 py-12 pb-24'>
				{active === "terms"   && <TermsContent />}
				{active === "privacy" && <PrivacyContent />}
				{active === "delivery" && <DeliveryContent />}
				{active === "refund"  && <RefundContent />}
			</main>
		</AppLayout>
	);
};

export default Page;
