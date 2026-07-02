"use client";
import AppLayout from "@src/components/AppLayout";
import { useRouter } from "next/navigation";
import { FiCheckCircle, FiArrowRight } from "react-icons/fi";

const Page = () => {
	const router = useRouter();

	return (
		<AppLayout>
			<div className='flex flex-col items-center justify-center min-h-[70vh] px-4 py-20 text-center'>
				<div className='inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6'>
					<FiCheckCircle className='w-8 h-8 text-green-600' />
				</div>
				<h1 className='text-2xl lg:text-3xl font-bold text-gray-900 mb-3'>Password updated</h1>
				<p className='text-gray-500 text-sm max-w-sm mb-8 leading-relaxed'>
					Your password has been changed successfully. You can now sign in with your new password.
				</p>
				<button
					onClick={() => router.push("/user/login")}
					className='inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors text-sm'
				>
					Sign In Now <FiArrowRight className='w-4 h-4' />
				</button>
			</div>
		</AppLayout>
	);
};

export default Page;
