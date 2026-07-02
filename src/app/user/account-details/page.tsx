"use client";
export const dynamic = "force-dynamic";
import {
	filterCustomersByEmail,
} from "@constants";
import AppLayout from "@src/components/AppLayout";
import Dashboard from "@src/components/Dashboard";
import {
	useCustomer,
	useUpdateCustomer,
} from "@src/components/lib/woocommerce";
import useToken from "@src/components/hooks/useToken";
import Uploader from "@src/components/image-uploader/Uploader";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import { useQueryClient } from "react-query";
import { toast } from "react-toastify";

const inputClass =
	'w-full bg-transparent border-b border-gray-200 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-900 transition-colors';
const labelClass = 'block text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1';

const Page = () => {
	const { email: customerEmail } = useToken();
	const [imageUrl, setImageUrl] = useState<string | undefined>('');
	const [uploadImage, setUploadImage] = useState<string | undefined>('');
	const queryClient = useQueryClient();
	const router = useRouter();

	const { data: customer } = useCustomer('');
	const wc_customer2_info: Woo_Customer_Type[] = customer ?? [];
	const wc_customer_info: Woo_Customer_Type | undefined =
		filterCustomersByEmail(wc_customer2_info, customerEmail);

	const [firstName, setFirstname] = useState<string | undefined>('');
	const [lastName, setLastName] = useState<string | undefined>('');
	const [username, setUsername] = useState<string | undefined>('');
	const [homeAddres, setHomeAddres] = useState<string | undefined>('');
	const [phoneNum, setPhoneNum] = useState<string | undefined>('');
	const [email, setEmail] = useState<string | undefined>('');

	useEffect(() => {
		if (wc_customer_info) {
			setImageUrl(wc_customer_info?.shipping?.address_2);
			setFirstname(wc_customer_info?.first_name);
			setLastName(wc_customer_info?.last_name);
			setUsername(wc_customer_info?.username);
			setHomeAddres(wc_customer_info?.billing?.address_1);
			setPhoneNum(wc_customer_info?.billing?.phone);
			setEmail(wc_customer_info?.email);
		}
	}, [wc_customer_info, imageUrl]);

	const {
		mutate: updateCustomer,
		isLoading: updateCustomerIsLoading,
	} = useUpdateCustomer();

	const handleFormSubmit = async () => {
		const payload = {
			id: wc_customer_info?.id,
			email,
			first_name: firstName,
			last_name: lastName,
			username,
			billing: {
				first_name: firstName,
				last_name: lastName,
				address_1: homeAddres,
				email,
				phone: phoneNum,
			},
			shipping: {
				first_name: firstName,
				last_name: lastName,
				address_2: uploadImage ?? imageUrl,
			},
		};

		updateCustomer(payload, {
			onSuccess: () => {
				queryClient.invalidateQueries('customer');
				toast.success('Profile updated successfully');
				router.push('/user/dashboard');
			},
			onError: () => {
				toast.error('Failed to update profile');
			},
		});
	};

	return (
		<AppLayout>
			<Dashboard>
				<div className='max-w-2xl'>
					{/* Header */}
					<div className='mb-10'>
						<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Account</p>
						<h1 className='text-2xl font-extrabold text-gray-900 tracking-tight'>Account Details</h1>
					</div>

					{/* Avatar upload */}
					<div className='mb-10 pb-10 border-b border-gray-100'>
						<label className={labelClass}>Profile Photo</label>
						<div className='mt-3'>
							<Uploader imageUrl={imageUrl} setUploadImage={setUploadImage} />
						</div>
					</div>

					{/* Form fields */}
					<form className='space-y-8'>
						<div className='grid sm:grid-cols-2 gap-8'>
							<div>
								<label htmlFor='firstName' className={labelClass}>First Name</label>
								<input
									type='text'
									id='firstName'
									value={firstName}
									onChange={(e) => setFirstname(e.target.value)}
									placeholder='John'
									className={inputClass}
								/>
							</div>
							<div>
								<label htmlFor='lastName' className={labelClass}>Last Name</label>
								<input
									type='text'
									id='lastName'
									value={lastName}
									onChange={(e) => setLastName(e.target.value)}
									placeholder='Doe'
									className={inputClass}
								/>
							</div>
						</div>

						<div className='grid sm:grid-cols-2 gap-8'>
							<div>
								<label htmlFor='username' className={labelClass}>Username</label>
								<input
									type='text'
									id='username'
									value={username}
									onChange={(e) => setUsername(e.target.value)}
									placeholder='johndoe'
									className={inputClass}
								/>
							</div>
							<div>
								<label htmlFor='phone' className={labelClass}>Phone Number</label>
								<input
									type='tel'
									id='phone'
									value={phoneNum}
									onChange={(e) => setPhoneNum(e.target.value)}
									placeholder='+234 000 000 0000'
									className={inputClass}
								/>
							</div>
						</div>

						<div>
							<label htmlFor='homeAddress' className={labelClass}>Home Address</label>
							<input
								type='text'
								id='homeAddress'
								value={homeAddres}
								onChange={(e) => setHomeAddres(e.target.value)}
								placeholder='123 Main Street, Lagos'
								className={inputClass}
							/>
						</div>

						<div>
							<label htmlFor='email' className={labelClass}>Email Address</label>
							<input
								type='email'
								id='email'
								value={email}
								disabled
								className={`${inputClass} text-gray-400 cursor-not-allowed`}
							/>
						</div>

						<div className='pt-2'>
							<button
								type='button'
								onClick={handleFormSubmit}
								disabled={updateCustomerIsLoading}
								className='inline-flex items-center gap-2 bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase px-8 py-4 hover:bg-black transition-colors disabled:opacity-50'
							>
								{updateCustomerIsLoading ? (
									<ImSpinner2 className='text-base animate-spin' />
								) : (
									'Update Profile'
								)}
							</button>
						</div>
					</form>
				</div>
			</Dashboard>
		</AppLayout>
	);
};

export default Page;
