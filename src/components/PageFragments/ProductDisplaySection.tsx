"use client";

import React, { useEffect, useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import {
	FiShare2, FiShield, FiTruck, FiRefreshCw,
	FiHeart, FiShoppingCart, FiChevronRight,
	FiStar, FiCheckCircle, FiX,
} from "react-icons/fi";
import { useCart } from "react-use-cart";
import { useQuery } from "react-query";
import Picture from "../picture/Picture";
import SocialMediaShare from "../common/SocialMediaShare";
import { useProduct } from "../lib/woocommerce";
import RelatedProductsSection from "./RelatedProductsSection";
import { Skeleton } from "@heroui/react";
import Drawer from "rc-drawer";
import { FormatMoney2 } from "../Reusables/FormatMoney";
import Image from "next/image";
import ProductTable from "../Tables/ProductTable";
import Link from "next/link";

interface ProductDisplaySectionProps {
	FormatedId?: string;
}

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
	const sz = size === "lg" ? "w-5 h-5" : "w-3.5 h-3.5";
	return (
		<span className="flex gap-0.5">
			{[1, 2, 3, 4, 5].map((s) => (
				<FiStar key={s} className={`${sz} ${s <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
			))}
		</span>
	);
}

function ReviewsTab({ productId }: { productId: number }) {
	const [page, setPage] = useState(1);
	const { data, isLoading } = useQuery(
		["product-reviews", productId, page],
		() => fetch(`/api/products/${productId}/reviews?page=${page}&per_page=8`).then((r) => r.json()),
		{ keepPreviousData: true },
	);

	if (isLoading) {
		return (
			<div className="space-y-3 max-w-2xl">
				{[1, 2, 3].map((i) => (
					<div key={i} className="animate-pulse p-5 bg-gray-50 rounded-2xl space-y-2">
						<div className="h-3 bg-gray-200 rounded w-1/5" />
						<div className="h-3 bg-gray-200 rounded w-full" />
						<div className="h-3 bg-gray-200 rounded w-2/3" />
					</div>
				))}
			</div>
		);
	}

	if (!data || !Array.isArray(data.reviews) || data.reviews.length === 0) {
		return (
			<div className="py-16 text-center">
				<FiStar className="w-10 h-10 mx-auto mb-3 text-gray-200" />
				<p className="text-gray-500 font-semibold">No reviews yet</p>
				<p className="text-sm text-gray-400 mt-1">Be the first to share your experience</p>
			</div>
		);
	}

	const stats = data.stats;
	const dist = stats?.distribution ?? {};

	return (
		<div className="max-w-2xl space-y-6">
			{/* Summary card */}
			<div className="bg-[#f5f5f3] p-6 flex flex-col sm:flex-row gap-6 items-center">
				<div className="text-center">
					<p className="text-5xl font-black text-gray-900">{stats?.average?.toFixed(1) ?? "0.0"}</p>
					<Stars rating={stats?.average ?? 0} size="lg" />
					<p className="text-xs text-gray-400 mt-1">{stats?.total ?? 0} reviews</p>
				</div>
				<div className="flex-1 w-full space-y-1.5">
					{[5, 4, 3, 2, 1].map((star) => {
						const count = dist[star] ?? 0;
						const pct = stats?.total ? Math.round((count / stats.total) * 100) : 0;
						return (
							<div key={star} className="flex items-center gap-2 text-xs text-gray-500">
								<span className="w-3 font-semibold">{star}</span>
								<FiStar className="w-3 h-3 fill-amber-400 text-amber-400" />
								<div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
									<div className="h-full bg-amber-400 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
								</div>
								<span className="w-4 text-right">{count}</span>
							</div>
						);
					})}
				</div>
			</div>

			{/* Review cards */}
			<div className="space-y-3">
				{data.reviews.map((review: any) => (
					<div key={review.id} className="p-5 bg-white border border-gray-100">
						<div className="flex items-start justify-between mb-2">
							<div className="flex items-center gap-3">
								<div className="w-9 h-9 bg-gray-100 text-gray-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
									{review.reviewer?.[0]?.toUpperCase() ?? "?"}
								</div>
								<div>
									<p className="font-semibold text-gray-900 text-sm">{review.reviewer}</p>
									<div className="flex items-center gap-2 mt-0.5">
										<Stars rating={review.rating} />
										{review.verified && (
											<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">
												<FiCheckCircle className="w-2.5 h-2.5" /> Verified
											</span>
										)}
									</div>
								</div>
							</div>
							<span className="text-xs text-gray-400">
								{new Date(review.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
							</span>
						</div>
						<p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
					</div>
				))}
			</div>

			{data.pages > 1 && (
				<div className="flex gap-2 justify-center pt-2">
					{Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
						<button
							key={p}
							onClick={() => setPage(p)}
							className={`w-8 h-8 text-xs font-bold transition-colors ${p === page ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
						>
							{p}
						</button>
					))}
				</div>
			)}
		</div>
	);
}

const ProductDisplaySection = ({ FormatedId }: ProductDisplaySectionProps) => {
	const [selectedImage, setSelectedImage] = useState(0);
	const { data: product, isLoading } = useProduct(FormatedId);
	const Product: ProductType = product;

	const pathname = usePathname();
	const { addItem, removeItem, updateItem, getItem } = useCart();

	const [baseUrl, setBaseUrl] = useState("");
	const [isLoadingMainImage, setIsLoadingMainImage] = useState(false);
	const [isCartOpen, setIsCartOpen] = useState(false);
	const [drawerWidth, setDrawerWidth] = useState<number | string>("100%");
	const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");
	const [isWishlisted, setIsWishlisted] = useState(false);
	const [shareOpen, setShareOpen] = useState(false);

	useEffect(() => {
		setBaseUrl(`${window.location.protocol}//${window.location.host}`);
		setDrawerWidth(window.innerWidth > 768 ? 580 : "100%");
	}, []);

	const discount = useMemo(() => {
		if (!Product?.regular_price || !Product?.price) return 0;
		const reg = parseInt(Product.regular_price);
		const sale = parseInt(Product.price);
		if (reg <= sale) return 0;
		return Math.round(((reg - sale) / reg) * 100);
	}, [Product]);

	if (isLoading) {
		return (
			<div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
				<div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-12">
					<Skeleton className="aspect-[4/3] w-full" />
					<div className="space-y-4">
						<Skeleton className="h-4 w-1/3" />
						<Skeleton className="h-9 w-full" />
						<Skeleton className="h-9 w-2/3" />
						<Skeleton className="h-7 w-1/3" />
						<Skeleton className="h-20 w-full" />
						<Skeleton className="h-12 w-full" />
					</div>
				</div>
			</div>
		);
	}

	if (!Product) return null;

	const ID = Product.id.toString();
	const price = parseInt(Product.price);
	const cartItem = getItem(ID);
	const qty = cartItem?.quantity || 0;
	const inStock = Product.stock_status === "instock";

	const increase = () => addItem({ id: ID, name: Product.name, price, quantity: qty + 1, image: Product.images[0]?.src });
	const decrease = () => qty <= 1 ? removeItem(ID) : updateItem(ID, { quantity: qty - 1 });

	return (
		<>
			{/* ── BREADCRUMB ── */}
			<div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-100">
				<nav className="flex items-center gap-1.5 text-xs text-gray-400">
					<Link href="/" className="hover:text-primary transition-colors">Home</Link>
					<FiChevronRight className="w-3 h-3" />
					<Link href="/category" className="hover:text-primary transition-colors">Shop</Link>
					{Product.categories[0] && (
						<>
							<FiChevronRight className="w-3 h-3" />
							<span dangerouslySetInnerHTML={{ __html: Product.categories[0].name }} className="hover:text-primary transition-colors cursor-pointer" />
						</>
					)}
					<FiChevronRight className="w-3 h-3" />
					<span className="text-gray-700 font-medium line-clamp-1 max-w-[160px]">{Product.name}</span>
				</nav>
			</div>

			{/* ── MAIN PRODUCT SECTION ── */}
			<div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
				<div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_460px] gap-10 lg:gap-16 items-start">

					{/* ── LEFT: GALLERY ── */}
					<div className="space-y-4">
						{/* Main image */}
						<div className="relative bg-[#f5f5f3] overflow-hidden aspect-square">
							{discount > 0 && (
								<span className="absolute top-4 left-4 z-10 bg-gray-900 text-white text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1">
									–{discount}%
								</span>
							)}
							<div className="absolute top-4 right-4 z-10 flex gap-2">
								<button
									onClick={() => setIsWishlisted(!isWishlisted)}
									className={`w-8 h-8 bg-white border border-gray-100 flex items-center justify-center transition-colors ${isWishlisted ? "text-red-500" : "text-gray-400 hover:text-red-400"}`}
								>
									<FiHeart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
								</button>
								<button
									onClick={() => setShareOpen(!shareOpen)}
									className="w-8 h-8 bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors"
								>
									<FiShare2 className="w-4 h-4" />
								</button>
							</div>
							<Image
								src={Product.images[selectedImage]?.src}
								alt={Product.name}
								className={`w-full h-full object-contain p-8 transition-all duration-500 ${isLoadingMainImage ? "opacity-30 scale-95" : "opacity-100 scale-100"}`}
								width={900}
								height={900}
								priority
								onLoad={() => setIsLoadingMainImage(false)}
							/>
						</div>

						{/* Thumbnails */}
						{Product.images.length > 1 && (
							<div className="grid grid-cols-5 gap-2">
								{Product.images.slice(0, 5).map((img, i) => (
									<button
										key={img.id}
										onClick={() => { setIsLoadingMainImage(true); setSelectedImage(i); }}
										className={`aspect-square overflow-hidden border-2 transition-all bg-[#f5f5f3] ${
											selectedImage === i ? "border-gray-900" : "border-transparent hover:border-gray-300"
										}`}
									>
										<Picture src={img.src} alt="" className="w-full h-full object-contain p-1" />
									</button>
								))}
							</div>
						)}

						{/* Share panel */}
						{shareOpen && (
							<div className="bg-[#f5f5f3] p-4 flex items-center justify-between gap-4">
								<span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Share</span>
								<SocialMediaShare shareUrl={`${baseUrl}${pathname}`} title={Product.name} />
								<button onClick={() => setShareOpen(false)} className="text-gray-400 hover:text-gray-600">
									<FiX className="w-4 h-4" />
								</button>
							</div>
						)}
					</div>

					{/* ── RIGHT: INFO PANEL ── */}
					<div className="space-y-6">
						{/* Category + title */}
						<div>
							{Product.categories[0] && (
								<p
									dangerouslySetInnerHTML={{ __html: Product.categories[0].name }}
									className="text-xs font-bold uppercase tracking-[3px] text-primary mb-2"
								/>
							)}
							<h1 className="text-2xl lg:text-3xl font-extrabold text-gray-900 leading-snug tracking-tight">
								{Product.name}
							</h1>
							{Product.rating_count > 0 && (
								<div className="flex items-center gap-2 mt-2">
									<Stars rating={parseFloat(Product.average_rating ?? "0") || 0} />
									<span className="text-xs text-gray-400">
										{Number(Product.average_rating).toFixed(1)} ({Product.rating_count})
									</span>
								</div>
							)}
						</div>

						{/* Price block */}
						<div className="border border-gray-100 px-5 py-4 flex items-end justify-between">
							<div>
								<p className="text-3xl font-black text-primary">
									<FormatMoney2 value={price} />
								</p>
								{Product.regular_price && parseInt(Product.regular_price) > price && (
									<p className="text-sm text-gray-400 line-through mt-0.5">
										<FormatMoney2 value={parseInt(Product.regular_price)} />
									</p>
								)}
							</div>
							<span className={`text-[10px] font-bold px-2.5 py-1 border tracking-wide ${
								inStock ? "bg-green-50 text-green-600 border-green-100" : "bg-red-50 text-red-500 border-red-100"
							}`}>
								● {inStock ? "In Stock" : "Out of Stock"}
							</span>
						</div>

						{/* Specifications */}
						{Product.attributes.length > 0 && (
							<div>
								<p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Specifications</p>
								<div className="grid grid-cols-2 gap-2">
									{Product.attributes.map((attr) => (
										<div key={attr.id} className="border border-gray-100 px-4 py-3">
											<p className="text-[10px] font-bold uppercase text-gray-400 tracking-wide">{attr.name}</p>
											<p className="text-sm font-semibold text-gray-800 mt-0.5">{attr.options.join(", ")}</p>
										</div>
									))}
								</div>
							</div>
						)}

						{/* Quantity + Cart */}
						<div className="flex items-end gap-3">
							<div>
								<p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">Quantity</p>
								<div className="flex items-center border border-gray-200 bg-white">
									<button onClick={decrease} className="w-10 h-11 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors">
										<AiOutlineMinus className="w-3.5 h-3.5" />
									</button>
									<span className="w-11 text-center font-bold text-gray-900 text-sm">{qty}</span>
									<button onClick={increase} className="w-10 h-11 flex items-center justify-center bg-gray-900 text-white hover:bg-black transition-colors">
										<AiOutlinePlus className="w-3.5 h-3.5" />
									</button>
								</div>
							</div>
							<button
								onClick={() => { if (qty === 0) increase(); setIsCartOpen(true); }}
								disabled={!inStock}
								className="flex-1 h-11 flex items-center justify-center gap-2 bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase hover:bg-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
							>
								<FiShoppingCart className="w-4 h-4" />
								{qty > 0 ? "View Cart" : "Add to Cart"}
							</button>
						</div>

						{/* Trust row */}
						<div className="flex items-center gap-4 pt-2 border-t border-gray-100">
							{[
								{ icon: <FiShield className="w-4 h-4" />, label: "Secure" },
								{ icon: <FiTruck className="w-4 h-4" />, label: "Fast Delivery" },
								{ icon: <FiRefreshCw className="w-4 h-4" />, label: "Easy Returns" },
							].map(({ icon, label }) => (
								<div key={label} className="flex items-center gap-1.5 text-gray-500">
									<span className="text-primary">{icon}</span>
									<span className="text-xs font-semibold">{label}</span>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* ── TABS: DESCRIPTION / REVIEWS ── */}
				<div className="mt-16 border-t border-gray-100 pt-10">
					<div className="flex gap-6 mb-8">
						{(["description", "reviews"] as const).map((tab) => (
							<button
								key={tab}
								onClick={() => setActiveTab(tab)}
								className={`text-sm font-bold pb-3 border-b-2 transition-all ${
									activeTab === tab
										? "border-primary text-primary"
										: "border-transparent text-gray-400 hover:text-gray-600"
								}`}
							>
								{tab === "reviews" ? `Reviews (${Product.rating_count})` : "Description"}
							</button>
						))}
					</div>

					{activeTab === "description" ? (
						<div
							className="prose prose-gray max-w-3xl leading-relaxed text-gray-600"
							dangerouslySetInnerHTML={{ __html: Product.description }}
						/>
					) : (
						<ReviewsTab productId={Product.id} />
					)}
				</div>

				{/* ── RELATED PRODUCTS ── */}
				<div className="mt-16 border-t border-gray-100 pt-10">
					<div className="flex items-center justify-between mb-8">
						<div>
							<p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1">Suggested</p>
							<h2 className="text-xl lg:text-2xl font-extrabold text-gray-900 tracking-tight">You May Also Like</h2>
						</div>
						<Link href="/category" className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors">
							View All
						</Link>
					</div>
					<RelatedProductsSection productCategoryId={Product.categories[0]?.id.toString()} />
				</div>
			</div>

			<Drawer open={isCartOpen} onClose={() => setIsCartOpen(false)} placement="right" width={drawerWidth} maskClosable>
				<ProductTable onClose={() => setIsCartOpen(false)} />
			</Drawer>
		</>
	);
};

export default ProductDisplaySection;
