import { Metadata } from "next";

// 1. Core Configuration Constants
export const SITE_NAME = "SterlingByte Technologies Limited";
export const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL || "https://sterlingbyte.com";
export const TWITTER_HANDLE = "@SterlingByteLtd";

interface SEOConfig {
	title: string;
	description: string;
	keywords: string[];
	url?: string;
	ogImage?: string;
	noIndex?: boolean;
}
// 2. The SEO Database
export const SEODATA: Record<string, SEOConfig> = {
	default: {
		title: `${SITE_NAME} | Computers, Peripherals & Software in Nigeria`,
		description:
			"SterlingByte Technologies Limited is Nigeria's trusted retailer of laptops, desktop computers, monitors, peripherals, and software licenses — premium brands at competitive prices.",
		keywords: [
			"SterlingByte Technologies Limited",
			"Buy Laptops Nigeria",
			"Computer Store Nigeria",
			"Software Licenses Nigeria",
			"Computer Peripherals Lagos",
			"Buy MacBook Nigeria",
		],
		url: SITE_URL,
		ogImage: `${SITE_URL}/og-main.png`,
	},
	home: {
		title: `${SITE_NAME} | Shop Laptops, PCs, Monitors & Software Online`,
		description:
			"Shop the best laptops, desktop computers, monitors, keyboards, mice, printers, storage drives, and software from top brands like Apple, Dell, HP, Lenovo, and Logitech — fast delivery across Nigeria.",
		keywords: [
			"Buy Laptops Online Nigeria",
			"MacBook Pro Nigeria",
			"Dell XPS Nigeria",
			"Lenovo ThinkPad Nigeria",
			"Gaming Laptops Nigeria",
			"Computer Shop Lagos",
		],
		url: SITE_URL,
	},
	category: {
		title: `Browse All Products | ${SITE_NAME}`,
		description:
			"Explore our full catalogue of laptops, desktop computers, monitors, keyboards, mice, printers, storage devices, and software licenses from globally trusted brands.",
		keywords: [
			"Laptop Categories Nigeria",
			"Desktop Computers Nigeria",
			"Computer Monitors Nigeria",
			"External Storage Nigeria",
			"Antivirus Software Nigeria",
		],
	},
	product: {
		title: `Product Details | ${SITE_NAME}`,
		description:
			"Get full specs, pricing, and availability for computers, peripherals, and software at SterlingByte Technologies Limited Nigeria.",
		keywords: [
			"Computer Specs Nigeria",
			"Buy PC Accessories Nigeria",
			"Software License Price Nigeria",
		],
	},
	login: {
		title: `Sign In | ${SITE_NAME}`,
		description:
			"Log in to your SterlingByte Technologies Limited account to track orders, manage your wishlist, and access exclusive deals on computers and peripherals.",
		keywords: [
			"SterlingByte Technologies Limited login",
			"Computer store account Nigeria",
			"Track order Nigeria",
		],
	},
	register: {
		title: `Create Account | ${SITE_NAME}`,
		description:
			"Join SterlingByte Technologies Limited to enjoy faster checkout, order tracking, and personalised recommendations on laptops, software, and more.",
		keywords: [
			"Create account SterlingByte Technologies Limited",
			"Register computer store Nigeria",
			"New customer signup",
		],
	},
	user_dashboard: {
		title: `My Account | ${SITE_NAME}`,
		description:
			"View and manage your orders, saved addresses, wishlist, and account settings at SterlingByte Technologies Limited.",
		keywords: [
			"My orders Nigeria",
			"Account dashboard computer store",
			"Order history STERLINGBYTE",
		],
		noIndex: true,
	},
	cart: {
		title: `Shopping Cart | ${SITE_NAME}`,
		description:
			"Review your selected laptops, peripherals, and software before checkout. Fast, secure payment via Paystack.",
		keywords: [
			"Shopping cart Nigeria",
			"Buy computers online Nigeria",
			"Secure checkout Nigeria",
		],
		noIndex: true,
	},
	checkout: {
		title: `Checkout | ${SITE_NAME}`,
		description:
			"Complete your purchase securely at SterlingByte Technologies Limited. We deliver laptops, monitors, and software across Nigeria.",
		keywords: [
			"Online checkout Nigeria",
			"Buy laptop securely Nigeria",
			"Paystack checkout",
		],
		noIndex: true,
	},
};

/**
 * Helper to generate Next.js Metadata objects
 */
export function constructMetadata(
	pageKey: keyof typeof SEODATA = "default",
): Metadata {
	const config = SEODATA[pageKey] || SEODATA.default;

	// Merge page-specific keywords with default brand keywords
	const allKeywords = Array.from(
		new Set([...config.keywords, ...SEODATA.default.keywords]),
	);

	return {
		title: config.title,
		description: config.description,
		keywords: allKeywords.join(", "),
		openGraph: {
			title: config.title,
			description: config.description,
			url: config.url || SITE_URL,
			siteName: SITE_NAME,
			images: [{ url: config.ogImage || SEODATA.default.ogImage! }],
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title: config.title,
			description: config.description,
			creator: TWITTER_HANDLE,
			images: [config.ogImage || SEODATA.default.ogImage!],
		},
		robots: config.noIndex ? "noindex, nofollow" : "index, follow",
		alternates: {
			canonical: config.url || SITE_URL,
		},
	};
}
