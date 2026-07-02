"use client";
import AppLayout from "@src/components/AppLayout";
import dynamicImport from "next/dynamic";
import { createOrder } from "@src/lib/api";
import { useCart } from "react-use-cart";

export const dynamic = "force-dynamic";

const PremiumCheckoutFlow = dynamicImport(
	() => import("@src/components/PageFragments/PremiumCheckoutFlow"),
	{ ssr: false }
);

const Page = () => {
	const { items, cartTotal } = useCart() as any;

	const shipping = cartTotal > 50 ? 0 : 10;
	const tax = cartTotal * 0.1;
	const total = cartTotal + tax + shipping;

	const handleCheckoutComplete = async (checkoutData: any) => {
		try {
			const cart = items.map((item: any) => ({
				product_id: item.id,
				quantity: item.quantity,
				price: item.price,
				name: item.name || item.title,
				image: item.image,
			}));

			await createOrder({
				cart,
				user_info: {
					name: `${checkoutData.firstName} ${checkoutData.lastName}`,
					email: checkoutData.email,
					contact: checkoutData.phone,
					address: checkoutData.address,
					city: checkoutData.city,
					country: checkoutData.country,
					state: checkoutData.state,
				},
				subTotal: cartTotal,
				shippingCost: shipping,
				discount: 0,
				total,
				shippingOption: "standard",
				paymentMethod: checkoutData.paymentMethod || "paystack",
				paymentRef: checkoutData.paymentRef,
				type: "order",
			});
		} catch (error) {
			console.error("Order creation failed:", error);
		}
	};

	return (
		<AppLayout>
			<PremiumCheckoutFlow
				cartTotal={cartTotal}
				onCompleteCheckout={handleCheckoutComplete}
			/>
		</AppLayout>
	);
};

export default Page;
