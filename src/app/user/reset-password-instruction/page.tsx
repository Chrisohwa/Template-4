"use client";
import AppLayout from "@src/components/AppLayout";
import { useRouter } from "next/navigation";
import { FiMail, FiArrowRight } from "react-icons/fi";

const Page = () => {
	const router = useRouter();

	return (
		<AppLayout>
			<div className='flex flex-col items-center justify-center min-h-[70vh] px-4 py-20 text-center'>
				<div className='inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6'>
					<FiMail className='w-8 h-8 text-green-600' />
				</div>
				<h1 className='text-2xl lg:text-3xl font-bold text-gray-900 mb-3'>Check your inbox</h1>
				<p className='text-gray-500 text-sm max-w-sm mb-8 leading-relaxed'>
					We&apos;ve sent a password reset link to your email. The link is valid for 24 hours. Check your spam folder if you don&apos;t see it.
				</p>
				<button
					onClick={() => router.push("/user/login")}
					className='inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors text-sm'
				>
					Back to Sign In <FiArrowRight className='w-4 h-4' />
				</button>
			</div>
		</AppLayout>
	);
};

export default Page;
