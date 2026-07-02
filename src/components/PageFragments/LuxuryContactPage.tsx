'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { sendContactMessage } from '@src/lib/api';
import { useQuery } from 'react-query';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import { SiWhatsapp } from 'react-icons/si';

interface ContactFormData {
	name: string;
	email: string;
	phone: string;
	subject: string;
	message: string;
}

const LuxuryContactPage: React.FC = () => {
	const [formData, setFormData] = useState<ContactFormData>({
		name: '', email: '', phone: '', subject: '', message: '',
	});
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const { data: settings } = useQuery<Record<string, string>>(
		['global-settings'],
		() => fetch('/api/setting/global/all').then((r) => r.json()),
		{ staleTime: 5 * 60 * 1000 },
	);

	const contactPhone   = settings?.contact  || '';
	const contactEmail   = settings?.email    || '';
	const contactAddress = settings?.address  || '';

	const handleChange = (field: keyof ContactFormData, value: string) =>
		setFormData((prev) => ({ ...prev, [field]: value }));

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		try {
			await sendContactMessage(formData);
			setIsSubmitted(true);
			setTimeout(() => {
				setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
				setIsSubmitted(false);
			}, 4000);
		} catch {
			// silent
		} finally {
			setIsLoading(false);
		}
	};

	const inputClass =
		'w-full bg-transparent border-b border-gray-200 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-900 transition-colors';
	const labelClass = 'block text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1';

	return (
		<div className='bg-white min-h-screen'>

			{/* Breadcrumb */}
			<div className='border-b border-gray-100'>
				<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-3 flex items-center gap-2 text-xs text-gray-400'>
					<Link href='/' className='hover:text-gray-700 transition-colors'>Home</Link>
					<span>/</span>
					<span className='text-gray-700 font-medium'>Contact</span>
				</div>
			</div>

			{/* ── Page header: split layout ── */}
			<div className='border-b border-gray-100'>
				<div className='max-w-[1440px] mx-auto px-5 lg:px-8'>
					<div className='grid lg:grid-cols-2 gap-0'>
						{/* Left */}
						<div className='py-16 lg:py-20 lg:border-r border-gray-100 lg:pr-16'>
							<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2'>Contact</p>
							<h1 className='text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-none mb-5'>
								Let's Talk.
							</h1>
							<p className='text-sm text-gray-500 leading-relaxed max-w-sm'>
								Have a question about a product, an order, or just want to say hello?
								We're here Monday–Friday, 9AM–6PM.
							</p>
						</div>

						{/* Right: Quick channels */}
						<div className='py-16 lg:py-20 lg:pl-16 flex flex-col justify-center space-y-6'>
							{contactPhone && (
								<a href={`tel:${contactPhone}`} className='flex items-center gap-4 group'>
									<div className='w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 group-hover:border-gray-900 group-hover:text-gray-900 transition-colors flex-shrink-0'>
										<FiPhone className='w-4 h-4' />
									</div>
									<div>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400'>Phone</p>
										<p className='text-sm font-semibold text-gray-900'>{contactPhone}</p>
									</div>
								</a>
							)}
							{contactEmail && (
								<a href={`mailto:${contactEmail}`} className='flex items-center gap-4 group'>
									<div className='w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 group-hover:border-gray-900 group-hover:text-gray-900 transition-colors flex-shrink-0'>
										<FiMail className='w-4 h-4' />
									</div>
									<div>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400'>Email</p>
										<p className='text-sm font-semibold text-gray-900'>{contactEmail}</p>
									</div>
								</a>
							)}
							{contactAddress && (
								<div className='flex items-center gap-4'>
									<div className='w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0'>
										<FiMapPin className='w-4 h-4' />
									</div>
									<div>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400'>Address</p>
										<p className='text-sm font-semibold text-gray-900'>{contactAddress}</p>
									</div>
								</div>
							)}
							<div className='flex items-center gap-4'>
								<div className='w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0'>
									<FiClock className='w-4 h-4' />
								</div>
								<div>
									<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400'>Hours</p>
									<p className='text-sm font-semibold text-gray-900'>Mon–Fri: 9AM–6PM</p>
									<p className='text-xs text-gray-400'>Saturday: 10AM–4PM</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* ── Main: Form + Info ── */}
			<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-16 lg:py-20'>
				<div className='grid lg:grid-cols-[1fr_360px] gap-16'>

					{/* Contact form */}
					<div>
						<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Send a Message</p>
						<h2 className='text-2xl font-extrabold text-gray-900 tracking-tight mb-10'>We'll respond within 24 hours.</h2>

						{isSubmitted ? (
							<div className='py-16 border border-gray-100 text-center px-8'>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3'>Received</p>
								<h3 className='text-xl font-extrabold text-gray-900 tracking-tight mb-2'>Message Sent</h3>
								<p className='text-sm text-gray-500'>Thank you for reaching out. We'll get back to you shortly.</p>
							</div>
						) : (
							<form onSubmit={handleSubmit} className='space-y-8'>
								<div className='grid sm:grid-cols-2 gap-8'>
									<div>
										<label className={labelClass}>Full Name *</label>
										<input
											type='text'
											value={formData.name}
											onChange={(e) => handleChange('name', e.target.value)}
											placeholder='John Doe'
											required
											className={inputClass}
										/>
									</div>
									<div>
										<label className={labelClass}>Email *</label>
										<input
											type='email'
											value={formData.email}
											onChange={(e) => handleChange('email', e.target.value)}
											placeholder='john@example.com'
											required
											className={inputClass}
										/>
									</div>
								</div>

								<div className='grid sm:grid-cols-2 gap-8'>
									<div>
										<label className={labelClass}>Phone</label>
										<input
											type='tel'
											value={formData.phone}
											onChange={(e) => handleChange('phone', e.target.value)}
											placeholder='+234 000 000 0000'
											className={inputClass}
										/>
									</div>
									<div>
										<label className={labelClass}>Subject *</label>
										<input
											type='text'
											value={formData.subject}
											onChange={(e) => handleChange('subject', e.target.value)}
											placeholder='Order enquiry, support…'
											required
											className={inputClass}
										/>
									</div>
								</div>

								<div>
									<label className={labelClass}>Message *</label>
									<textarea
										value={formData.message}
										onChange={(e) => handleChange('message', e.target.value)}
										placeholder='Tell us how we can help…'
										required
										rows={5}
										className={`${inputClass} resize-none`}
									/>
								</div>

								<button
									type='submit'
									disabled={isLoading}
									className='inline-flex items-center gap-2 bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase px-8 py-4 hover:bg-black transition-colors disabled:opacity-50'
								>
									{isLoading ? 'Sending…' : <><FiSend className='w-3.5 h-3.5' /> Send Message</>}
								</button>
							</form>
						)}
					</div>

					{/* Right: FAQ + WhatsApp */}
					<div className='space-y-10'>

						{/* FAQ */}
						<div>
							<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>FAQ</p>
							<h3 className='text-base font-extrabold text-gray-900 tracking-tight mb-6'>Common Questions</h3>
							<div className='space-y-0'>
								{[
									{ q: 'What is your response time?', a: 'We reply to all messages within 24 business hours.' },
									{ q: 'Do you ship internationally?', a: 'Yes, we ship to most countries worldwide.' },
									{ q: 'What is your return policy?', a: '30-day money-back guarantee on all products.' },
									{ q: 'Can I track my order?', a: 'Yes — tracking details are emailed after dispatch.' },
								].map(({ q, a }, i) => (
									<div key={i} className='py-4 border-b border-gray-100 last:border-0'>
										<p className='text-sm font-semibold text-gray-900 mb-1'>{q}</p>
										<p className='text-xs text-gray-500 leading-relaxed'>{a}</p>
									</div>
								))}
							</div>
						</div>

						{/* WhatsApp CTA */}
						{contactPhone && (
							<div className='border border-gray-100 p-6'>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Instant Help</p>
								<p className='text-sm font-extrabold text-gray-900 tracking-tight mb-4'>Chat with us on WhatsApp</p>
								<a
									href={`https://wa.me/${contactPhone.replace(/\D/g, '')}`}
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-2 bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase px-5 py-3 hover:bg-black transition-colors'
								>
									<SiWhatsapp className='w-4 h-4' />
									Open WhatsApp
								</a>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* ── Dark footer band ── */}
			<section style={{ background: '#3a3633' }} className='py-14'>
				<div className='max-w-[1440px] mx-auto px-5 lg:px-8'>
					<div className='grid lg:grid-cols-3 gap-8'>
						<div className='lg:col-span-2'>
							<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2'>Visit Us</p>
							<h2 className='text-xl font-extrabold text-white tracking-tight mb-2'>
								{contactAddress || 'Plot 15, Electronics Way, Victoria Island, Lagos'}
							</h2>
							<p className='text-xs text-gray-400'>Open Monday–Friday 9AM–6PM · Saturday 10AM–4PM</p>
						</div>
						<div className='flex flex-col justify-center'>
							<a
								href='https://maps.google.com'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-2 border border-gray-500 text-white text-[11px] font-bold tracking-widest uppercase px-6 py-3 hover:border-white transition-colors self-start lg:self-auto'
							>
								<FiMapPin className='w-3.5 h-3.5' />
								View on Map
							</a>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default LuxuryContactPage;
