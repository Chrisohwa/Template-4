"use client";
import React, { useState, useTransition } from "react";
import { Form, FormikProvider, useFormik } from "formik";
import { LoginFormModel } from "../config/models";
import { useRouter } from "next/navigation";
import { AUTH_EMAIL, AUTH_TOKEN_KEY } from "@constants";
import Cookies from "js-cookie";
import { ImSpinner2 } from "react-icons/im";
import { FiEye, FiEyeOff, FiCheck, FiArrowRight } from "react-icons/fi";
import { useMutation, useQueryClient } from "react-query";
import { login } from "@utils/endpoints";
import { toast } from "react-toastify";
import { APICall } from "@utils";
import { useAppDispatch } from "../hooks";
import { authLogin } from "../Redux/Auth";
import Link from "next/link";
import TextInput from "../Reusables/TextInput";

interface FormValues {
	email: string;
	password: string;
}

const FEATURES = [
	"Track all your orders in one place",
	"Save favourites to your wishlist",
	"Faster checkout with saved details",
	"Access exclusive member-only deals",
];

const LoginForm = () => {
	const router = useRouter();
	const dispatch = useAppDispatch();
	const [showPassword, setShowPassword] = useState(false);
	const queryClient = useQueryClient();
	const [isPending, startTransition] = useTransition();

	const loginMutation = useMutation(
		async (value: FormValues) => {
			const response = await APICall(login, [value], true, true);
			return response?.data;
		},
		{
			onSuccess: async (data, variable: FormValues) => {
				const accessToken = data?.token ?? data?.data?.token;
				const roles: string[] = data?.roles ?? data?.data?.user?.roles ?? [];
				const email = data?.email ?? data?.data?.user?.email ?? variable.email;
				const userData: UserType = data?.data?.user ?? data;

				if (accessToken && (roles.length === 0 || roles[0] === "customer")) {
					Cookies.set(AUTH_TOKEN_KEY, accessToken);
					Cookies.set(AUTH_EMAIL, email);
					dispatch(authLogin({ token: accessToken, user: { ...userData, email, roles } }));
					queryClient.invalidateQueries("customer");
					toast.success("Welcome back!");
					startTransition(() => { router.push("/"); });
				} else if (!accessToken) {
					toast.error("Login failed. Please check your credentials.");
				}
			},
			onError: () => {
				toast.error("Something went wrong. Please try again.");
			},
		},
	);

	const formik = useFormik({
		initialValues: { email: "", password: "" } as FormValues,
		validationSchema: LoginFormModel,
		onSubmit: (values) => { loginMutation.mutateAsync(values); },
	});

	return (
		<div className='flex flex-1 min-h-[calc(100svh-80px)]'>
			{/* ── Left brand panel ── */}
			<div className='hidden lg:flex lg:w-5/12 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 flex-col justify-between p-12 relative overflow-hidden'>
				{/* Decorative blobs */}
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
							Welcome back to<br />
							<span className='text-primary'>premium shopping</span>
						</h2>
						<p className='text-gray-400 text-base leading-relaxed'>
							Sign in to manage your orders, wishlist, and account details.
						</p>
					</div>
					<ul className='space-y-3'>
						{FEATURES.map((f) => (
							<li key={f} className='flex items-center gap-3 text-gray-300 text-sm'>
								<span className='w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0'>
									<FiCheck className='w-3 h-3 text-primary' />
								</span>
								{f}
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
				{/* Mobile logo */}
				<Link href='/' className='lg:hidden flex items-center gap-2 mb-8'>
					<img src='/images/logo.svg' alt='SterlingByte Technologies Limited' className='h-8 w-auto' />
					<div className='flex flex-col leading-none'>
						<span className='text-sm font-extrabold tracking-tight text-gray-900'>SterlingByte Technologies Limited</span>
						<span className='text-[10px] font-medium tracking-widest text-gray-500 uppercase'>Limited</span>
					</div>
				</Link>

				<div className='w-full max-w-md mx-auto'>
					<h1 className='text-2xl lg:text-3xl font-bold text-gray-900 mb-1'>Sign in</h1>
					<p className='text-gray-500 text-sm mb-8'>
						No account?{" "}
						<Link href='/user/register' className='text-primary font-semibold hover:underline'>
							Create one free
						</Link>
					</p>

					<FormikProvider value={formik}>
						<Form className='space-y-5'>
							{/* Email */}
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

							{/* Password */}
							<div>
								<div className='flex items-center justify-between mb-1.5'>
									<label htmlFor='password' className='block text-sm font-medium text-gray-700'>
										Password
									</label>
									<Link href='/user/forget-password' className='text-xs text-primary hover:underline font-medium'>
										Forgot password?
									</Link>
								</div>
								<TextInput
									id='password'
									placeholder='Enter your password'
									type={showPassword ? "text" : "password"}
									showPasswordIcon
									showPassword={showPassword}
									togglePasswordVisibility={() => setShowPassword((p) => !p)}
									passwordIconClassname='text-gray-400 hover:text-gray-600'
									className={`w-full px-4 py-3 rounded-lg border bg-white text-gray-900 text-sm outline-none transition focus:ring-2 focus:ring-primary/50 focus:border-primary ${
										formik.touched.password && formik.errors.password
											? "border-red-400 bg-red-50"
											: "border-gray-300"
									}`}
								/>
								{formik.touched.password && formik.errors.password && (
									<p className='text-red-500 text-xs mt-1'>{formik.errors.password}</p>
								)}
							</div>

							<button
								type='submit'
								disabled={!formik.isValid || loginMutation.isLoading || isPending}
								className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-white text-sm transition-all duration-200 ${
									formik.isValid && !loginMutation.isLoading && !isPending
										? "bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg"
										: "bg-primary/50 cursor-not-allowed"
								}`}
							>
								{loginMutation.isLoading || isPending ? (
									<><ImSpinner2 className='animate-spin' /> Signing in…</>
								) : (
									<>Sign In <FiArrowRight className='w-4 h-4' /></>
								)}
							</button>
						</Form>
					</FormikProvider>

					<p className='mt-8 text-xs text-center text-gray-400'>
						By signing in you agree to our{" "}
						<Link href='/terms-of-use' className='hover:underline text-gray-500'>Terms of Service</Link>
						{" "}and{" "}
						<Link href='/privacy' className='hover:underline text-gray-500'>Privacy Policy</Link>.
					</p>
				</div>
			</div>
		</div>
	);
};

export default LoginForm;
