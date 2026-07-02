"use client";
import { changePasswordPayLoad, filterCustomersByEmail } from "@constants";
import { changePasswordFormModel } from "@src/components/config/models";
import useToken from "@src/components/hooks/useToken";
import { useCustomer } from "@src/components/lib/woocommerce";
import { APICall } from "@utils";
import { changeWpPassword } from "@utils/endpoints";
import { Field, Form, FormikProvider, useFormik } from "formik";
import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { ImSpinner2 } from "react-icons/im";
import { useMutation } from "react-query";

interface FormValues {
	email?: string;
	old_password: string;
	new_password: string;
}

const inputClass =
	'w-full bg-transparent border-b border-gray-200 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-900 transition-colors';
const labelClass = 'block text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1';

const ChangePasswordForm = () => {
	const { email: customerEmail } = useToken();
	const [showOldPassword, setShowOldPassword] = useState(false);
	const [showNewPassword, setShowNewPassword] = useState(false);
	const { data: customer } = useCustomer('');
	const wc_customer2_info: Woo_Customer_Type[] = customer ?? [];
	const wc_customer_info: Woo_Customer_Type | undefined =
		filterCustomersByEmail(wc_customer2_info, customerEmail);

	const initialValues: FormValues = {
		email: wc_customer_info?.email,
		old_password: '',
		new_password: '',
	};

	const changePasswordMutation = useMutation(
		async (value: FormValues) => {
			const response = await APICall(changeWpPassword, value, true, true);
			return response?.data;
		},
		{
			onSuccess: async () => {
				formik.resetForm();
			},
			onError: () => {},
		},
	);

	const handleFormSubmit = async (
		values: FormValues,
		setSubmitting: (val: boolean) => void,
	) => {
		try {
			setSubmitting(true);
			await changePasswordMutation.mutateAsync(values);
			setSubmitting(false);
		} catch {
			setSubmitting(false);
		}
	};

	const formik = useFormik({
		initialValues,
		enableReinitialize: true,
		validationSchema: changePasswordFormModel,
		onSubmit: (values, { setSubmitting }) => {
			handleFormSubmit(values, setSubmitting);
		},
	});

	return (
		<div className='max-w-md'>
			{/* Header */}
			<div className='mb-10'>
				<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Security</p>
				<h1 className='text-2xl font-extrabold text-gray-900 tracking-tight'>Change Password</h1>
			</div>

			<FormikProvider value={formik}>
				<Form className='space-y-8'>
					{/* Email — read-only */}
					<div>
						<label htmlFor='email' className={labelClass}>
							Email Address
						</label>
						<Field
							type='text'
							id='email'
							name='email'
							disabled
							className={`${inputClass} text-gray-400 cursor-not-allowed`}
						/>
						{formik.touched.email && formik.errors.email && (
							<p className='text-red-500 mt-1 text-xs'>{formik.errors.email}</p>
						)}
					</div>

					{/* Current password */}
					<div>
						<label htmlFor='old_password' className={labelClass}>
							Current Password <span className='text-red-400'>*</span>
						</label>
						<div className='relative'>
							<Field
								type={showOldPassword ? 'text' : 'password'}
								id='old_password'
								name='old_password'
								placeholder='Enter current password'
								className={`${inputClass} pr-10 ${
									formik.touched.old_password && formik.errors.old_password
										? 'border-red-400'
										: ''
								}`}
							/>
							<button
								type='button'
								className='absolute right-0 top-3 text-gray-400 hover:text-gray-700 transition-colors'
								onClick={() => setShowOldPassword((v) => !v)}
							>
								{showOldPassword ? <FaEye className='w-4 h-4' /> : <FaEyeSlash className='w-4 h-4' />}
							</button>
						</div>
						{formik.touched.old_password && formik.errors.old_password && (
							<p className='text-red-500 mt-1 text-xs'>{formik.errors.old_password}</p>
						)}
					</div>

					{/* New password */}
					<div>
						<label htmlFor='new_password' className={labelClass}>
							New Password <span className='text-red-400'>*</span>
						</label>
						<div className='relative'>
							<Field
								type={showNewPassword ? 'text' : 'password'}
								id='new_password'
								name='new_password'
								placeholder='Enter new password'
								className={`${inputClass} pr-10 ${
									formik.touched.new_password && formik.errors.new_password
										? 'border-red-400'
										: ''
								}`}
							/>
							<button
								type='button'
								className='absolute right-0 top-3 text-gray-400 hover:text-gray-700 transition-colors'
								onClick={() => setShowNewPassword((v) => !v)}
							>
								{showNewPassword ? <FaEye className='w-4 h-4' /> : <FaEyeSlash className='w-4 h-4' />}
							</button>
						</div>
						{formik.touched.new_password && formik.errors.new_password && (
							<p className='text-red-500 mt-1 text-xs'>{formik.errors.new_password}</p>
						)}
					</div>

					<div className='pt-2'>
						<button
							type='submit'
							disabled={!formik.isValid || formik.isSubmitting}
							className='inline-flex items-center gap-2 bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase px-8 py-4 hover:bg-black transition-colors disabled:opacity-40'
						>
							{formik.isSubmitting ? (
								<ImSpinner2 className='text-base animate-spin' />
							) : (
								'Change Password'
							)}
						</button>
					</div>
				</Form>
			</FormikProvider>
		</div>
	);
};

export default ChangePasswordForm;
