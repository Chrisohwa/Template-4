"use client";
import AppLayout from "@src/components/AppLayout";
import PremiumCategoryPage from "@src/components/PageFragments/PremiumCategoryPage";
import { fetchProducts, fetchCategories, transformProductForComponent } from "@src/lib/api";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
	FiMonitor,
	FiHardDrive,
	FiWifi,
	FiPrinter,
	FiCpu,
	FiGrid,
	FiShield,
	FiMousePointer,
} from "react-icons/fi";

const CATEGORY_META: Record<string, { icon: React.ReactNode; color: string }> = {
	"Laptops & Notebooks": {
		icon: <FiCpu className='w-5 h-5' />,
		color: "bg-blue-50 text-blue-600 border-blue-100 hover:border-blue-400",
	},
	"Desktop Computers": {
		icon: <FiMonitor className='w-5 h-5' />,
		color: "bg-purple-50 text-purple-600 border-purple-100 hover:border-purple-400",
	},
	"Monitors & Displays": {
		icon: <FiMonitor className='w-5 h-5' />,
		color: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:border-emerald-400",
	},
	"Keyboards & Mice": {
		icon: <FiMousePointer className='w-5 h-5' />,
		color: "bg-orange-50 text-orange-600 border-orange-100 hover:border-orange-400",
	},
	"Printers & Scanners": {
		icon: <FiPrinter className='w-5 h-5' />,
		color: "bg-red-50 text-red-600 border-red-100 hover:border-red-400",
	},
	"Storage & Drives": {
		icon: <FiHardDrive className='w-5 h-5' />,
		color: "bg-yellow-50 text-yellow-600 border-yellow-100 hover:border-yellow-400",
	},
	"Software & Licenses": {
		icon: <FiShield className='w-5 h-5' />,
		color: "bg-indigo-50 text-indigo-600 border-indigo-100 hover:border-indigo-400",
	},
	"Networking & Connectivity": {
		icon: <FiWifi className='w-5 h-5' />,
		color: "bg-teal-50 text-teal-600 border-teal-100 hover:border-teal-400",
	},
};

const Page = () => {
	const [products, setProducts] = useState<any[]>([]);
	const [categories, setCategories] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadData = async () => {
			try {
				const [productsData, categoriesData] = await Promise.all([
					fetchProducts(undefined, undefined, 1, 24),
					fetchCategories(),
				]);
				setProducts(productsData.products.map(transformProductForComponent));
				setCategories(categoriesData);
			} catch (error) {
				console.error("Error loading category data:", error);
			} finally {
				setLoading(false);
			}
		};
		loadData();
	}, []);

	const subcategories = categories.slice(0, 8).map((c) => ({
		name: c.name,
		count: c.count,
		href: `/category/${c.slug}-${c.id}`,
	}));

	if (loading) {
		return (
			<AppLayout>
				<div className='flex items-center justify-center min-h-screen'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary' />
				</div>
			</AppLayout>
		);
	}

	return (
		<AppLayout>
			{/* ── Hero banner ── */}
			<div className='bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white mt-14 slg:mt-12'>
				<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-14 lg:py-20'>
					<div className='flex items-start gap-3 mb-2'>
						<Link href='/' className='text-[10px] font-semibold tracking-widest uppercase text-gray-500 hover:text-gray-300 transition-colors'>
							Home
						</Link>
						<span className='text-gray-600 text-[10px]'>/</span>
						<span className='text-[10px] font-semibold tracking-widest uppercase text-primary/80'>All Products</span>
					</div>
					<h1 className='text-3xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight'>
						Computers, Peripherals<br className='hidden lg:block' /> &amp; Software
					</h1>
					<p className='text-gray-400 text-sm lg:text-base max-w-2xl leading-relaxed'>
						Premium laptops, desktop computers, monitors, keyboards, storage, and
						software licenses from globally trusted brands — delivered fast across Nigeria.
					</p>
					<div className='flex flex-wrap gap-2 mt-6'>
						{["MacBook Pro", "Dell XPS 15", "Lenovo ThinkPad", "Logitech MX", "Microsoft 365"].map((tag) => (
							<span
								key={tag}
								className='px-3 py-1 bg-white/10 border border-white/10 text-[11px] font-medium text-gray-300 rounded-full'
							>
								{tag}
							</span>
						))}
					</div>
				</div>
			</div>

			{/* ── Category tiles ── */}
			{subcategories.length > 0 && (
				<div className='bg-gray-50 border-b border-gray-200'>
					<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-8'>
						<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-4'>Shop by Category</p>
						<div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3'>
							{subcategories.map((cat) => {
								const meta = CATEGORY_META[cat.name] ?? {
									icon: <FiGrid className='w-5 h-5' />,
									color: "bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-400",
								};
								return (
									<Link
										key={cat.name}
										href={cat.href}
										className={`flex flex-col items-center gap-2 px-3 py-5 border rounded-lg text-center transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${meta.color}`}
									>
										<div className='opacity-80'>{meta.icon}</div>
										<span className='text-[11px] font-semibold leading-tight'>{cat.name}</span>
										<span className='text-[10px] opacity-50'>{cat.count} items</span>
									</Link>
								);
							})}
						</div>
					</div>
				</div>
			)}

			{/* ── Product listing ── */}
			<PremiumCategoryPage
				categoryName='All Products'
				categoryDescription='Browse our full catalogue of computers, peripherals, and software.'
				breadcrumbs={[
					{ label: "Home", href: "/" },
					{ label: "All Products", href: "/category" },
				]}
				products={products}
				subcategories={subcategories}
				hideHeader
			/>
		</AppLayout>
	);
};

export default Page;
