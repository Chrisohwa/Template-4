"use client";
import React, { useState } from "react";
import { FormikProvider, Form, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { ForgetPasswordFormModel } from "../config/models";
import { forgotPassword } from "@utils/endpoints";
import { useMutation } from "react-query";
import { APICall } from "@utils";
import { ImSpinner2 } from "react-icons/im";
import { FiArrowRight, FiMail, FiCheck } from "react-icons/fi";
import Link from "next/link";
import TextInput from "../Reusables/TextInput";

interface FormValues {
	email: string;
}

const TIPS = [
	"Check your spam/junk folder if no email arrives",
	"Reset link is valid for 24 hours",
	"Your account remains secure throughout",
];

const ForgotPasswordForm = () => {
	const router = useRouter();
	const [submitted, setSubmitted] = useState(false);
	const [submittedEmail, setSubmittedEmail] = useState("");

	const forgotPasswordMutation = useMutation(
		async (value: FormValues) => {
			const response = await APICall(forgotPassword, value, true, true);
			return response;
		},
		{
			onSuccess: (data, variable: FormValues) => {
				if (data?.data?.message === "Password reset email sent successfully.") {
					setSubmittedEmail(variable.email);
					setSubmitted(true);
					formik.resetForm();
				}
			},
		},
	);

	const formik = useFormik({
		initialValues: { email: "" } as FormValues,
		validationSchema: ForgetPasswordFormModel,
		onSubmit: async (values) => {
			await forgotPasswordMutation.mutateAsync(values);
		},
	});

	return (
		<div className='flex flex-1 min-h-[calc(100svh-80px)]'>
			{/* ── Left brand panel ── */}
			<div className='hidden lg:flex lg:w-5/12 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 flex-col justify-between p-12 relative overflow-hidden'>
				<div className='absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl' />
				<div className='absolute -bottom-24 -left-24 w-72 h-72 bg-primary/5 rounded-full blur-3xl' />

				<Link href='/' className='relative z-10 flex items-center gap-2'>
					<img src='/images/logo.svg' alt='SterlingByte Technologies Limited' className='h-9 w-auto' />
					<div className='flex flex-col leading-none'>
						<span className='text-sm font-extrabold tracking-tight text-white'>SterlingByte Technologies Limited</span>
						<span className='text-[10px] font-medium tracking-widest text-gray-400 uppercase'>Limited</span>
					</div>
				</Link>

				<div className='relative z-10 space-y-8'>
					<div>
						<h2 className='text-3xl xl:text-4xl font-bold font-luxury text-white leading-snug mb-3'>
							Forgot your<br />
							<span className='text-primary'>password?</span>
						</h2>
						<p className='text-gray-400 text-base leading-relaxed'>
							No worries — it happens. Enter your email and we&apos;ll send a reset link right away.
						</p>
					</div>
					<ul className='space-y-3'>
						{TIPS.map((tip) => (
							<li key={tip} className='flex items-center gap-3 text-gray-300 text-sm'>
								<span className='w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0'>
									<FiCheck className='w-3 h-3 text-primary' />
								</span>
								{tip}
							</li>
						))}
					</ul>
				</div>

				<p className='relative z-10 text-xs text-gray-600'>
					© {new Date().getFullYear()} SterlingByte Technologies Limited. All rights reserved.
				</p>
			</div>

			{/* ── Right form panel ── */}
			<div className='w-full lg:w-7/12 flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-12 bg-white'>
				<Link href='/' className='lg:hidden flex items-center gap-2 mb-8'>
					<img src='/images/logo.svg' alt='SterlingByte Technologies Limited' className='h-8 w-auto' />
					<div className='flex flex-col leading-none'>
						<span className='text-sm font-extrabold tracking-tight text-gray-900'>SterlingByte Technologies Limited</span>
						<span className='text-[10px] font-medium tracking-widest text-gray-500 uppercase'>Limited</span>
					</div>
				</Link>

				<div className='w-full max-w-md mx-auto'>
					{submitted ? (
						<div className='text-center space-y-4'>
							<div className='inline-flex items-center justify-center w-14 h-14 bg-green-100 rounded-full mb-2'>
								<FiMail className='w-7 h-7 text-green-600' />
							</div>
							<h1 className='text-2xl lg:text-3xl font-bold text-gray-900'>Check your inbox</h1>
							<p className='text-gray-500 text-sm'>
								We sent a password reset link to{" "}
								<strong className='text-gray-800'>{submittedEmail}</strong>.
								The link is valid for 24 hours.
							</p>
							<button
								onClick={() => router.push("/user/login")}
								className='mt-4 w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-white text-sm bg-primary hover:bg-primary/90 transition-all duration-200'
							>
								Back to Sign In <FiArrowRight className='w-4 h-4' />
							</button>
						</div>
					) : (
						<>
							<h1 className='text-2xl lg:text-3xl font-bold text-gray-900 mb-1'>Reset password</h1>
							<p className='text-gray-500 text-sm mb-8'>
								Remember it?{" "}
								<Link href='/user/login' className='text-primary font-semibold hover:underline'>
									Sign in instead
								</Link>
							</p>

							<FormikProvider value={formik}>
								<Form className='space-y-5'>
									<div>
										<label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1.5'>
											Email address
										</label>
										<TextInput
											id='email'
											placeholder='you@example.com'
											type='email'
											className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 text-sm outline-none transition focus:ring-2 focus:ring-primary/50 focus:border-primary ${
												formik.touched.email && formik.errors.email
													? "border-red-400 bg-red-50"
													: "border-gray-300"
											}`}
										/>
										{formik.touched.email && formik.errors.email && (
											<p className='text-red-500 text-xs mt-1'>{formik.errors.email}</p>
										)}
									</div>

									<button
										type='submit'
										disabled={!formik.isValid || forgotPasswordMutation.isLoading}
										className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-white text-sm transition-all duration-200 ${
											formik.isValid && !forgotPasswordMutation.isLoading
												? "bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg"
												: "bg-primary/50 cursor-not-allowed"
										}`}
									>
										{forgotPasswordMutation.isLoading ? (
											<><ImSpinner2 className='animate-spin' /> Sending…</>
										) : (
											<>Send Reset Link <FiArrowRight className='w-4 h-4' /></>
										)}
									</button>
								</Form>
							</FormikProvider>

							<p className='mt-8 text-xs text-center text-gray-400'>
								By submitting you agree to our{" "}
								<Link href='/terms-of-use' className='hover:underline text-gray-500'>Terms of Service</Link>
								{" "}and{" "}
								<Link href='/privacy' className='hover:underline text-gray-500'>Privacy Policy</Link>.
							</p>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

export default ForgotPasswordForm;
