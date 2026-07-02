import type { Metadata } from "next";
import AppLayout from "@src/components/AppLayout";
import Link from "next/link";
import { FiBriefcase } from "react-icons/fi";

export const metadata: Metadata = { title: "Careers — Coming Soon" };

const Page = () => (
	<AppLayout>
		<div className='min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 text-center'>
			<div className='inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-6'>
				<FiBriefcase className='w-7 h-7 text-primary' />
			</div>
			<h1 className='text-3xl lg:text-4xl font-bold font-luxury text-gray-900 mb-3'>We&apos;re Hiring Soon</h1>
			<p className='text-gray-500 text-base max-w-md mb-8'>
				We are growing our team. Job listings will be posted here soon. In the meantime, send your CV to careers@clearvisalimited.com.
			</p>
			<Link
				href='/contact-us'
				className='px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors'
			>
				Contact Us
			</Link>
		</div>
	</AppLayout>
);

export default Page;
