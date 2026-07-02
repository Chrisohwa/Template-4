import AppLayout from "@src/components/AppLayout";
import FaqAccordion from "@src/components/Reusables/Accordion/FaqAccordion";
import { FiHelpCircle } from "react-icons/fi";

const page = () => {
	return (
		<AppLayout>
			{/* Hero */}
			<div className='bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-4'>
				<div className='max-w-3xl mx-auto text-center'>
					<div className='inline-flex items-center justify-center w-14 h-14 bg-primary/20 rounded-full mb-5'>
						<FiHelpCircle className='w-7 h-7 text-primary' />
					</div>
					<h1 className='text-3xl lg:text-4xl font-bold font-luxury mb-3 text-white'>
						Frequently Asked Questions
					</h1>
					<p className='text-gray-400 text-sm lg:text-base max-w-xl mx-auto'>
						Everything you need to know about ordering, delivery, returns, and your account.
					</p>
				</div>
			</div>

			<main className='max-w-3xl mx-auto px-4 py-14 pb-24'>
				<FaqAccordion />
			</main>
		</AppLayout>
	);
};

export default page;
