import type { Metadata } from "next";
import AppLayout from "@src/components/AppLayout";
import Link from "next/link";
import { FiGift } from "react-icons/fi";

export const metadata: Metadata = { title: "Gift Cards — Coming Soon" };

const Page = () => (
	<AppLayout>
		<div className='min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 text-center'>
			<div className='inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-6'>
				<FiGift className='w-7 h-7 text-primary' />
			</div>
			<h1 className='text-3xl lg:text-4xl font-bold font-luxury text-gray-900 mb-3'>Gift Cards Coming Soon</h1>
			<p className='text-gray-500 text-base max-w-md mb-8'>
				Digital and physical gift cards are on the way. The perfect gift for every occasion.
			</p>
			<Link
				href='/category'
				className='px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors'
			>
				Shop Products Instead
			</Link>
		</div>
	</AppLayout>
);

export default Page;
