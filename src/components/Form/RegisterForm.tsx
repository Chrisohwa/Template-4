"use client";
import React, { useState } from "react";
import { Form, FormikProvider, useFormik } from "formik";
import { RegisterFormModel } from "../config/models";
import { useRouter } from "next/navigation";
import { AUTH_TOKEN_KEY, AUTH_EMAIL } from "@constants";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { ImSpinner2 } from "react-icons/im";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import TextInput from "../Reusables/TextInput";
import Link from "next/link";
import axios from "axios";

interface FormValues {
	first_name: string;
	last_name: string;
	email: string;
	password: string;
}

const PERKS = [
	"Free delivery on orders over ₦50,000",
	"Early access to new arrivals & sales",
	"One-click reorder from your history",
	"Dedicated customer support",
];

const RegisterForm = () => {
	const router = useRouter();
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const formik = useFormik({
		initialValues: { first_name: "", last_name: "", email: "", password: "" } as FormValues,
		validationSchema: RegisterFormModel,
		onSubmit: async (values, { resetForm }) => {
			setIsLoading(true);
			try {
				const step1 = await axios.post("/api/customer/verify-email", {
					name: `${values.first_name.trim()} ${values.last_name.trim()}`,
					email: values.email,
					password: values.password,
				});

				const verificationToken = step1.data?.token;
				if (!verificationToken) {
					toast.error("Registration failed. Please try again.");
					return;
				}

				const step2 = await axios.post(`/api/customer/register/${verificationToken}`);
				const jwtToken = step2.data?.token;

				if (jwtToken) {
					Cookies.set(AUTH_TOKEN_KEY, jwtToken);
					Cookies.set(AUTH_EMAIL, values.email);
					toast.success("Account created! Welcome to SterlingByte Technologies Limited.");
					resetForm();
					router.push("/");
				} else {
					toast.error("Account activation failed. Please try again.");
				}
			} catch (error: any) {
				toast.error(error?.response?.data?.message || "Something went wrong. Please try again.");
			} finally {
				setIsLoading(false);
			}
		},
	});

	const field = (id: keyof FormValues) =>
		formik.touched[id] && formik.errors[id]
			? "border-red-400 bg-red-50"
			: "border-gray-300";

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
							Join thousands of<br />
							<span className='text-primary'>happy shoppers</span>
						</h2>
						<p className='text-gray-400 text-base leading-relaxed'>
							Create your free account in under a minute and start shopping today.
						</p>
					</div>
					<ul className='space-y-3'>
						{PERKS.map((p) => (
							<li key={p} className='flex items-center gap-3 text-gray-300 text-sm'>
								<span className='w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0'>
									<FiCheck className='w-3 h-3 text-primary' />
								</span>
								{p}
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
					<h1 className='text-2xl lg:text-3xl font-bold text-gray-900 mb-1'>Create your account</h1>
					<p className='text-gray-500 text-sm mb-8'>
						Already have one?{" "}
						<Link href='/user/login' className='text-primary font-semibold hover:underline'>
							Sign in
						</Link>
					</p>

					<FormikProvider value={formik}>
						<Form className='space-y-4'>
							{/* Name row */}
							<div className='grid grid-cols-2 gap-3'>
								<div>
									<label htmlFor='first_name' className='block text-sm font-medium text-gray-700 mb-1.5'>
										First name
									</label>
									<TextInput
										id='first_name'
										placeholder='John'
										type='text'
										className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 text-sm outline-none transition focus:ring-2 focus:ring-primary/50 focus:border-primary ${field("first_name")}`}
									/>
									{formik.touched.first_name && formik.errors.first_name && (
										<p className='text-red-500 text-xs mt-1'>{formik.errors.first_name}</p>
									)}
								</div>
								<div>
									<label htmlFor='last_name' className='block text-sm font-medium text-gray-700 mb-1.5'>
										Last name
									</label>
									<TextInput
										id='last_name'
										placeholder='Doe'
										type='text'
										className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 text-sm outline-none transition focus:ring-2 focus:ring-primary/50 focus:border-primary ${field("last_name")}`}
									/>
									{formik.touched.last_name && formik.errors.last_name && (
										<p className='text-red-500 text-xs mt-1'>{formik.errors.last_name}</p>
									)}
								</div>
							</div>

							{/* Email */}
							<div>
								<label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1.5'>
									Email address
								</label>
								<TextInput
									id='email'
									placeholder='you@example.com'
									type='email'
									className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 text-sm outline-none transition focus:ring-2 focus:ring-primary/50 focus:border-primary ${field("email")}`}
								/>
								{formik.touched.email && formik.errors.email && (
									<p className='text-red-500 text-xs mt-1'>{formik.errors.email}</p>
								)}
							</div>

							{/* Password */}
							<div>
								<label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-1.5'>
									Password
								</label>
								<TextInput
									id='password'
									placeholder='Min. 8 characters'
									type={showPassword ? "text" : "password"}
									showPasswordIcon
									showPassword={showPassword}
									togglePasswordVisibility={() => setShowPassword((p) => !p)}
									passwordIconClassname='text-gray-400 hover:text-gray-600'
									className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 text-sm outline-none transition focus:ring-2 focus:ring-primary/50 focus:border-primary ${field("password")}`}
								/>
								{formik.touched.password && formik.errors.password && (
									<p className='text-red-500 text-xs mt-1'>{formik.errors.password}</p>
								)}
							</div>

							<button
								type='submit'
								disabled={!formik.isValid || isLoading}
								className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-white text-sm transition-all duration-200 ${
									formik.isValid && !isLoading
										? "bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg"
										: "bg-primary/50 cursor-not-allowed"
								}`}
							>
								{isLoading ? (
									<><ImSpinner2 className='animate-spin' /> Creating account…</>
								) : (
									<>Create Account <FiArrowRight className='w-4 h-4' /></>
								)}
							</button>
						</Form>
					</FormikProvider>

					<p className='mt-6 text-xs text-center text-gray-400'>
						By creating an account you agree to our{" "}
						<Link href='/terms-of-use' className='hover:underline text-gray-500'>Terms of Service</Link>
						{" "}and{" "}
						<Link href='/privacy' className='hover:underline text-gray-500'>Privacy Policy</Link>.
					</p>
				</div>
			</div>
		</div>
	);
};

export default RegisterForm;
