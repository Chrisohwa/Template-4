'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FiCheck, FiChevronRight, FiLock, FiX } from 'react-icons/fi';
import { useMutation } from 'react-query';
import { usePaystackPayment } from 'react-paystack';
import { useCart } from 'react-use-cart';
import { useFormik, FormikProvider, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { APICall } from '@utils';
import { encryptOrderData, createOrderData, cardPaymentRedirect, payOrder } from '@utils/endpoints';
import { PAYSTACK_PUBLIC_KEY } from '@utils/lib/data';
import { generateUniqueReference } from '@constants';
import { useAppSelector } from '../hooks';
import FormToast from '../Reusables/Toast/SigninToast';
import { useCurrencyFormat } from '../Reusables/FormatMoney';

type CheckoutStep = 'shipping' | 'payment' | 'review' | 'complete';
type PaymentMethod = 'alliance_pay' | 'paystack';

interface ShippingData {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	address: string;
	city: string;
	state: string;
	zipCode: string;
	country: string;
}

interface PremiumCheckoutFlowProps {
	cartTotal: number;
	cartItems?: any[];
	onCompleteCheckout?: (data: any) => void;
}

const shippingSchema = Yup.object({
	firstName: Yup.string().required('Required'),
	lastName: Yup.string().required('Required'),
	email: Yup.string().email('Invalid email').required('Required'),
	phone: Yup.string().required('Required'),
	address: Yup.string().required('Required'),
	city: Yup.string().required('Required'),
	state: Yup.string().required('Required'),
	zipCode: Yup.string().required('Required'),
	country: Yup.string().required('Required'),
});

const cardSchema = Yup.object({
	cardNumber: Yup.string().length(16, 'Must be 16 digits').required('Required'),
	expiryMonth: Yup.string().length(2, 'MM').required('Required'),
	expiryYear: Yup.string().length(2, 'YY').required('Required'),
	cvv: Yup.string().min(3).max(4).required('Required'),
});

const PremiumCheckoutFlow: React.FC<PremiumCheckoutFlowProps> = ({
	cartTotal = 0,
	cartItems = [],
	onCompleteCheckout,
}) => {
	const { items, emptyCart } = useCart() as any;
	const { baseCurrency, exchangeRate } = useAppSelector((s) => s.currency);
	const formatPrice = useCurrencyFormat();

	const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping');
	const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('paystack');
	const [paymentRef, setPaymentRef] = useState('');
	const [allianceCardOpen, setAllianceCardOpen] = useState(false);
	const [iframeUrl, setIframeUrl] = useState<string | null>(null);
	const [shippingData, setShippingData] = useState<ShippingData | null>(null);

	const convertedTotal = cartTotal * exchangeRate;
	const shipping = convertedTotal > 50000 ? 0 : 2500;
	const tax = convertedTotal * 0.075;
	const grandTotal = convertedTotal + tax + shipping;

	// ── Paystack ───────────────────────────────────────────────────────────────
	const paystackConfig = {
		reference: `txn-${Date.now()}`,
		email: shippingData?.email ?? '',
		amount: Math.round(grandTotal * 100),
		currency: baseCurrency.code || 'NGN',
		publicKey: PAYSTACK_PUBLIC_KEY,
	};
	const initializePaystackPayment = usePaystackPayment(paystackConfig);

	const handlePaystackSuccess = (response: any) => {
		onCompleteCheckout?.({ ...shippingData, paymentMethod: 'paystack', paymentRef: response?.reference });
		emptyCart();
		setCurrentStep('complete');
	};

	const handlePaystackClose = () => {
		FormToast({ message: 'Payment was cancelled', success: false });
	};

	// ── Alliance Pay mutations ─────────────────────────────────────────────────
	const payOrderMutation = useMutation(
		async (encryptedPaymentOrder: any) => {
			const res = await APICall(payOrder, encryptedPaymentOrder, true, true);
			return res?.data;
		},
		{
			onSuccess: (data) => {
				const redirectUrl = data?.data?.payment_detail?.redirect_url;
				if (redirectUrl) setIframeUrl(redirectUrl);
			},
			onError: (err: any) => {
				FormToast({ message: err?.response?.data?.message ?? 'Payment failed', success: false });
			},
		},
	);

	const cardPaymentMutation = useMutation(
		async (orderReferenceData: any) => {
			const res = await APICall(cardPaymentRedirect, orderReferenceData, false, true);
			return res?.data;
		},
		{
			onSuccess: async (data) => {
				await payOrderMutation.mutateAsync({ data });
			},
			onError: (err: any) => {
				FormToast({ message: err?.response?.data?.message ?? 'Card processing failed', success: false });
			},
		},
	);

	const createOrderMutation = useMutation(
		async (encryptedData: any) => {
			const res = await APICall(createOrderData, encryptedData, false, true);
			return res?.data;
		},
		{
			onSuccess: (data) => {
				setPaymentRef(data?.data?.order?.reference ?? '');
				setAllianceCardOpen(true);
			},
			onError: (err: any) => {
				FormToast({ message: err?.response?.data?.message ?? 'Order creation failed', success: false });
			},
		},
	);

	const encryptMutation = useMutation(
		async (data: any) => {
			const res = await APICall(encryptOrderData, data, false, true);
			return res?.data;
		},
		{
			onSuccess: async (data) => {
				await createOrderMutation.mutateAsync({ data });
			},
			onError: (err: any) => {
				FormToast({ message: err?.response?.data?.message ?? 'Encryption failed', success: false });
			},
		},
	);

	const handleAlliancePay = async () => {
		if (!shippingData) return;
		const payload = {
			Customer: {
				first_name: shippingData.firstName,
				last_name: shippingData.lastName,
				mobile: shippingData.phone,
				country: baseCurrency.countryCode || 'NG',
				email: shippingData.email,
			},
			Order: {
				amount: grandTotal,
				reference: generateUniqueReference(),
				description: `Order from ${shippingData.firstName} ${shippingData.lastName}`,
				currency: baseCurrency.code || 'NGN',
			},
		};
		await encryptMutation.mutateAsync(payload);
	};

	// ── Alliance Pay card form ─────────────────────────────────────────────────
	const cardFormik = useFormik({
		initialValues: { cardNumber: '', expiryMonth: '', expiryYear: '', cvv: '' },
		validationSchema: cardSchema,
		onSubmit: async (values) => {
			await cardPaymentMutation.mutateAsync({
				reference: paymentRef,
				payment_option: 'C',
				country: baseCurrency.countryCode || 'NG',
				card: {
					cvv: values.cvv,
					card_number: values.cardNumber,
					expiry_month: values.expiryMonth,
					expiry_year: values.expiryYear,
				},
			});
		},
	});

	// ── Shipping formik ───────────────────────────────────────────────────────
	const shippingFormik = useFormik<ShippingData>({
		initialValues: {
			firstName: '', lastName: '', email: '', phone: '',
			address: '', city: '', state: '', zipCode: '', country: 'Nigeria',
		},
		validationSchema: shippingSchema,
		onSubmit: (values) => {
			setShippingData(values);
			setCurrentStep('payment');
		},
	});

	const steps: { id: CheckoutStep; label: string; title: string }[] = [
		{ id: 'shipping', label: 'Shipping', title: 'Delivery Address' },
		{ id: 'payment', label: 'Payment', title: 'Payment Method' },
		{ id: 'review', label: 'Review', title: 'Order Review' },
	];

	const isAllianceLoading = encryptMutation.isLoading || createOrderMutation.isLoading || cardPaymentMutation.isLoading || payOrderMutation.isLoading;

	const handlePlaceOrder = () => {
		if (paymentMethod === 'paystack') {
			initializePaystackPayment({ onSuccess: handlePaystackSuccess, onClose: handlePaystackClose });
		} else {
			handleAlliancePay();
		}
	};

	// ── Complete screen ───────────────────────────────────────────────────────
	if (currentStep === 'complete') {
		return (
			<div className='min-h-screen bg-gray-50 flex items-center justify-center py-12 pt-8'>
				<div className='bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full mx-4'>
					<div className='w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6'>
						<FiCheck className='w-10 h-10 text-white' />
					</div>
					<h2 className='text-3xl font-luxury font-bold text-gray-900 mb-3'>Order Placed!</h2>
					<p className='text-gray-600 mb-8'>
						Thank you for your purchase. A confirmation email will be sent to{' '}
						<span className='font-semibold text-gray-900'>{shippingData?.email}</span>.
					</p>
					<Link
						href='/user/my-orders'
						className='inline-block px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors'
					>
						View My Orders
					</Link>
				</div>
			</div>
		);
	}

	return (
		<>
			<div className='min-h-screen bg-gray-50 py-12 pt-8'>
				<div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>

					{/* Progress Steps */}
					<div className='mb-10'>
						<div className='flex items-center justify-between max-w-xs mx-auto'>
							{steps.map((step, index) => (
								<React.Fragment key={step.id}>
									<div className={`flex flex-col items-center gap-1.5`}>
										<div
											className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm transition-all ${
												currentStep === step.id
													? 'bg-primary text-white shadow-lg'
													: steps.findIndex((s) => s.id === currentStep) > index
													? 'bg-green-500 text-white'
													: 'bg-gray-200 text-gray-500'
											}`}
										>
											{steps.findIndex((s) => s.id === currentStep) > index
												? <FiCheck className='w-4 h-4' />
												: index + 1}
										</div>
										<span className={`text-xs font-semibold ${currentStep === step.id ? 'text-primary' : 'text-gray-400'}`}>
											{step.label}
										</span>
									</div>
									{index < steps.length - 1 && (
										<div className={`flex-1 h-0.5 mb-4 mx-2 ${steps.findIndex((s) => s.id === currentStep) > index ? 'bg-green-500' : 'bg-gray-200'}`} />
									)}
								</React.Fragment>
							))}
						</div>
					</div>

					<div className='grid lg:grid-cols-3 gap-8'>
						{/* ── Main Form ── */}
						<div className='lg:col-span-2'>
							<div className='bg-white rounded-2xl shadow-sm p-6 lg:p-8'>
								<h1 className='text-2xl font-luxury font-bold text-gray-900 mb-6'>
									{steps.find((s) => s.id === currentStep)?.title}
								</h1>

								{/* SHIPPING */}
								{currentStep === 'shipping' && (
									<FormikProvider value={shippingFormik}>
										<Form className='space-y-5'>
											<div className='grid sm:grid-cols-2 gap-4'>
												{(['firstName', 'lastName'] as const).map((f) => (
													<div key={f}>
														<label className='block text-sm font-semibold text-gray-700 mb-1.5 capitalize'>
															{f === 'firstName' ? 'First Name' : 'Last Name'} *
														</label>
														<Field
															name={f}
															className='w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
														/>
														<ErrorMessage name={f} component='p' className='text-red-500 text-xs mt-1' />
													</div>
												))}
											</div>
											<div className='grid sm:grid-cols-2 gap-4'>
												{(['email', 'phone'] as const).map((f) => (
													<div key={f}>
														<label className='block text-sm font-semibold text-gray-700 mb-1.5 capitalize'>{f} *</label>
														<Field
															name={f}
															type={f === 'email' ? 'email' : 'tel'}
															className='w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
														/>
														<ErrorMessage name={f} component='p' className='text-red-500 text-xs mt-1' />
													</div>
												))}
											</div>
											<div>
												<label className='block text-sm font-semibold text-gray-700 mb-1.5'>Street Address *</label>
												<Field
													name='address'
													className='w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
												/>
												<ErrorMessage name='address' component='p' className='text-red-500 text-xs mt-1' />
											</div>
											<div className='grid sm:grid-cols-3 gap-4'>
												{(['city', 'state', 'zipCode'] as const).map((f) => (
													<div key={f}>
														<label className='block text-sm font-semibold text-gray-700 mb-1.5 capitalize'>
															{f === 'zipCode' ? 'Zip / Postal' : f.charAt(0).toUpperCase() + f.slice(1)} *
														</label>
														<Field
															name={f}
															className='w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
														/>
														<ErrorMessage name={f} component='p' className='text-red-500 text-xs mt-1' />
													</div>
												))}
											</div>
											<div>
												<label className='block text-sm font-semibold text-gray-700 mb-1.5'>Country *</label>
												<Field
													name='country'
													className='w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
												/>
												<ErrorMessage name='country' component='p' className='text-red-500 text-xs mt-1' />
											</div>
											<div className='pt-6 border-t border-gray-100'>
												<button
													type='submit'
													className='ml-auto flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-primary-200 text-white rounded-xl font-semibold hover:shadow-lg transition-all'
												>
													Continue to Payment <FiChevronRight className='w-4 h-4' />
												</button>
											</div>
										</Form>
									</FormikProvider>
								)}

								{/* PAYMENT */}
								{currentStep === 'payment' && (
									<div className='space-y-5'>
										<p className='text-sm text-gray-600'>Select your preferred payment gateway.</p>

										{/* Paystack */}
										<label className={`flex items-start gap-4 p-5 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === 'paystack' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
											<input
												type='radio'
												name='payment'
												value='paystack'
												checked={paymentMethod === 'paystack'}
												onChange={() => setPaymentMethod('paystack')}
												className='mt-0.5 w-4 h-4 accent-primary'
											/>
											<div className='flex-1'>
												<div className='flex items-center gap-2 mb-1'>
													<span className='font-bold text-gray-900'>Paystack</span>
													<span className='px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full'>Recommended</span>
												</div>
												<p className='text-sm text-gray-500'>Pay securely with card, bank transfer, or USSD via Paystack.</p>
											</div>
										</label>

										{/* Alliance Pay */}
										<label className={`flex items-start gap-4 p-5 border-2 rounded-xl cursor-pointer transition-all ${paymentMethod === 'alliance_pay' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
											<input
												type='radio'
												name='payment'
												value='alliance_pay'
												checked={paymentMethod === 'alliance_pay'}
												onChange={() => setPaymentMethod('alliance_pay')}
												className='mt-0.5 w-4 h-4 accent-primary'
											/>
											<div className='flex-1'>
												<span className='font-bold text-gray-900 block mb-1'>Alliance Pay</span>
												<p className='text-sm text-gray-500'>Pay with your card through Alliance Pay secure gateway.</p>
											</div>
										</label>

										<div className='flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-lg p-3'>
											<FiLock className='w-4 h-4 text-green-500 shrink-0' />
											Your payment details are encrypted and secure.
										</div>

										<div className='flex gap-3 pt-4 border-t border-gray-100'>
											<button
												onClick={() => setCurrentStep('shipping')}
												className='px-6 py-2.5 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-gray-300 transition-colors text-sm'
											>
												Back
											</button>
											<button
												onClick={() => setCurrentStep('review')}
												className='ml-auto flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-primary-200 text-white rounded-xl font-semibold hover:shadow-lg transition-all'
											>
												Review Order <FiChevronRight className='w-4 h-4' />
											</button>
										</div>
									</div>
								)}

								{/* REVIEW */}
								{currentStep === 'review' && shippingData && (
									<div className='space-y-5'>
										{/* Shipping summary */}
										<div className='bg-gray-50 rounded-xl p-5 border border-gray-200'>
											<div className='flex items-center justify-between mb-3'>
												<h4 className='font-semibold text-gray-900'>Shipping Address</h4>
												<button onClick={() => setCurrentStep('shipping')} className='text-primary text-sm font-semibold hover:underline'>Edit</button>
											</div>
											<p className='text-sm text-gray-600 leading-relaxed'>
												{shippingData.firstName} {shippingData.lastName}<br />
												{shippingData.address}<br />
												{shippingData.city}, {shippingData.state} {shippingData.zipCode}<br />
												{shippingData.country}
											</p>
											<p className='text-sm text-gray-500 mt-2'>{shippingData.email} · {shippingData.phone}</p>
										</div>

										{/* Payment summary */}
										<div className='bg-gray-50 rounded-xl p-5 border border-gray-200'>
											<div className='flex items-center justify-between mb-3'>
												<h4 className='font-semibold text-gray-900'>Payment Method</h4>
												<button onClick={() => setCurrentStep('payment')} className='text-primary text-sm font-semibold hover:underline'>Edit</button>
											</div>
											<p className='text-sm text-gray-900 font-semibold'>
												{paymentMethod === 'paystack' ? 'Paystack' : 'Alliance Pay'}
											</p>
											<p className='text-xs text-gray-500 mt-1'>
												{paymentMethod === 'paystack' ? 'Secure online payment via Paystack' : 'Secure card payment via Alliance Pay'}
											</p>
										</div>

										<div className='flex gap-3 pt-4 border-t border-gray-100'>
											<button
												onClick={() => setCurrentStep('payment')}
												className='px-6 py-2.5 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-gray-300 transition-colors text-sm'
											>
												Back
											</button>
											<button
												onClick={handlePlaceOrder}
												disabled={isAllianceLoading}
												className='ml-auto flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-primary-200 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-60'
											>
												{isAllianceLoading ? (
													<span className='flex items-center gap-2'>
														<svg className='animate-spin w-4 h-4' viewBox='0 0 24 24' fill='none'>
															<circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
															<path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8v8z' />
														</svg>
														Processing…
													</span>
												) : (
													<>Place Order <FiChevronRight className='w-4 h-4' /></>
												)}
											</button>
										</div>
									</div>
								)}
							</div>
						</div>

						{/* ── Order Summary Sidebar ── */}
						<div className='lg:col-span-1'>
							<div className='bg-white rounded-2xl shadow-sm p-6 sticky top-28'>
								<h3 className='text-lg font-bold text-gray-900 mb-5'>Order Summary</h3>
								<div className='space-y-3 mb-5 pb-5 border-b border-gray-100'>
									<div className='flex justify-between text-sm'>
										<span className='text-gray-500'>Subtotal</span>
										<span className='font-semibold'>{formatPrice(convertedTotal)}</span>
									</div>
									<div className='flex justify-between text-sm'>
										<span className='text-gray-500'>Shipping</span>
										<span className='font-semibold'>
											{shipping === 0 ? <span className='text-green-600'>Free</span> : formatPrice(shipping)}
										</span>
									</div>
									<div className='flex justify-between text-sm'>
										<span className='text-gray-500'>VAT (7.5%)</span>
										<span className='font-semibold'>{formatPrice(tax)}</span>
									</div>
								</div>
								<div className='flex justify-between items-center'>
									<span className='font-semibold text-gray-900'>Total</span>
									<span className='text-2xl font-bold text-primary'>{formatPrice(grandTotal)}</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* ── Alliance Pay card modal ── */}
			{allianceCardOpen && (
				<div className='fixed inset-0 z-[300] flex items-center justify-center p-4'>
					<button
						className='absolute inset-0 bg-black/60 backdrop-blur-sm cursor-default'
						onClick={() => setAllianceCardOpen(false)}
						aria-label='Close'
					/>
					<div className='relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-md p-8'>
						<button
							onClick={() => setAllianceCardOpen(false)}
							className='absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors'
						>
							<FiX className='w-5 h-5 text-gray-600' />
						</button>
						<h3 className='text-xl font-bold text-gray-900 mb-6'>Enter Card Details</h3>

						<FormikProvider value={cardFormik}>
							<Form className='space-y-4'>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-1.5'>Card Number *</label>
									<Field
										name='cardNumber'
										placeholder='1234567890123456'
										maxLength={16}
										className='w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm font-mono'
									/>
									<ErrorMessage name='cardNumber' component='p' className='text-red-500 text-xs mt-1' />
								</div>
								<div className='grid grid-cols-3 gap-3'>
									<div>
										<label className='block text-sm font-semibold text-gray-700 mb-1.5'>Month *</label>
										<Field
											name='expiryMonth'
											placeholder='MM'
											maxLength={2}
											className='w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
										/>
										<ErrorMessage name='expiryMonth' component='p' className='text-red-500 text-xs mt-1' />
									</div>
									<div>
										<label className='block text-sm font-semibold text-gray-700 mb-1.5'>Year *</label>
										<Field
											name='expiryYear'
											placeholder='YY'
											maxLength={2}
											className='w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
										/>
										<ErrorMessage name='expiryYear' component='p' className='text-red-500 text-xs mt-1' />
									</div>
									<div>
										<label className='block text-sm font-semibold text-gray-700 mb-1.5'>CVV *</label>
										<Field
											name='cvv'
											type='password'
											placeholder='•••'
											maxLength={4}
											className='w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:border-primary focus:outline-none text-sm'
										/>
										<ErrorMessage name='cvv' component='p' className='text-red-500 text-xs mt-1' />
									</div>
								</div>
								<div className='flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-lg p-3'>
									<FiLock className='w-4 h-4 text-green-500 shrink-0' />
									256-bit SSL encrypted
								</div>
								<button
									type='submit'
									disabled={cardPaymentMutation.isLoading || payOrderMutation.isLoading}
									className='w-full py-3 bg-gradient-to-r from-primary to-primary-200 text-white font-bold rounded-xl hover:shadow-lg transition-all disabled:opacity-60'
								>
									{cardPaymentMutation.isLoading || payOrderMutation.isLoading ? 'Processing…' : 'Pay Now'}
								</button>
							</Form>
						</FormikProvider>
					</div>
				</div>
			)}

			{/* ── Alliance Pay iframe ── */}
			{iframeUrl && (
				<div className='fixed inset-0 z-[400] bg-black/60 flex items-center justify-center p-4'>
					<div className='bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl'>
						<div className='flex items-center justify-between px-5 py-3 border-b border-gray-200'>
							<span className='font-semibold text-gray-900'>Complete Payment</span>
							<button
								onClick={() => {
									emptyCart();
									setIframeUrl(null);
									setAllianceCardOpen(false);
									onCompleteCheckout?.({ ...shippingData, paymentMethod: 'alliance_pay' });
									setCurrentStep('complete');
								}}
								className='p-2 hover:bg-gray-100 rounded-full transition-colors'
							>
								<FiX className='w-5 h-5 text-gray-600' />
							</button>
						</div>
						<iframe src={iframeUrl} width='100%' height='560' title='Alliance Pay' className='border-0' />
					</div>
				</div>
			)}
		</>
	);
};

export default PremiumCheckoutFlow;
