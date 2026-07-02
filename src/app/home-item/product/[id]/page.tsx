import AppLayout from "@src/components/AppLayout";
import ProductDisplaySection from "@src/components/PageFragments/ProductDisplaySection";
import { Back } from "@src/components/Reusables";

// Dynamic rendering — pages are fetched on demand, no build-time pre-generation needed
export const dynamic = "force-dynamic";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
	const { id } = await params;

	// id format: "{slug}-{productId}" e.g. "wireless-headphones-42"
	const lastDash = id.lastIndexOf("-");
	const formatedId = lastDash !== -1 ? id.slice(lastDash + 1) : id;

	return (
		<AppLayout className='mx-auto max-w-[1156px]'>
			<Back />
			<ProductDisplaySection FormatedId={formatedId} />
		</AppLayout>
	);
};

export default page;
