"use client";
import { filterCustomersByEmail, userSidebar } from "@constants";
import { FiShoppingBag } from "react-icons/fi";
import Link from "next/link";
import React, { ReactNode, useMemo } from "react";
import { BiLogOut } from "react-icons/bi";
import RecentOrder from "@src/components/RecentOrder";
import { usePathname } from "next/navigation";
import { signOut } from "@utils/lib";
import { useCustomer, useCustomerOrders } from "./lib/woocommerce";
import useToken from "./hooks/useToken";
import { useState } from "react";

interface DashboardProps {
	children?: ReactNode;
}

const Dashboard: React.FC<DashboardProps> = ({ children }) => {
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 10;
	const { email } = useToken();

	const { data: customerData, isLoading: isLoadingCustomer } = useCustomer("");
	const wc_customer_info = useMemo(() => {
		return filterCustomersByEmail(customerData as Woo_Customer_Type[], email);
	}, [customerData, email]);

	const { data: allCustomerOrders, isLoading: isLoadingOrders } =
		useCustomerOrders(wc_customer_info?.id);

	const OrderData: OrderGetType[] = allCustomerOrders;
	const totalItems = allCustomerOrders?.length || 0;
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	const pathname = usePathname();

	const handleLogOut = () => signOut();

	return (
		<div className='max-w-[1440px] mx-auto px-5 lg:px-8 py-10 min-h-screen'>
			<div className='flex gap-0'>

				{/* ── Sidebar ── */}
				<aside className='hidden lg:block w-52 flex-shrink-0'>
					<div className='sticky top-28 border-r border-gray-100 pr-8'>
						<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-4'>My Account</p>
						<nav>
							{userSidebar.map((item) => {
								const active = pathname.includes(item.href);
								return (
									<Link
										key={item.title}
										href={item.href}
										className={`flex items-center gap-3 py-3 text-sm border-b border-gray-50 transition-colors ${
											active
												? 'text-gray-900 font-bold'
												: 'text-gray-500 hover:text-gray-900 font-medium'
										}`}
									>
										<item.icon className='w-4 h-4 flex-shrink-0' aria-hidden />
										{item.title}
									</Link>
								);
							})}
							<button
								onClick={handleLogOut}
								className='flex items-center gap-3 py-3 text-sm text-gray-400 hover:text-gray-900 font-medium transition-colors w-full border-b border-gray-50'
							>
								<BiLogOut className='w-4 h-4 flex-shrink-0' />
								Logout
							</button>
						</nav>
					</div>
				</aside>

				{/* ── Main content ── */}
				<div className='flex-1 lg:pl-12 min-w-0'>
					{!children && (
						<div>
							{/* Stats row */}
							<div className='mb-8'>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Overview</p>
								<h1 className='text-2xl font-extrabold text-gray-900 tracking-tight mb-6'>Dashboard</h1>
								<div className='grid grid-cols-2 sm:grid-cols-3 gap-4'>
									<div className='border border-gray-100 p-5'>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Total Orders</p>
										<p className='text-3xl font-extrabold text-gray-900'>{OrderData?.length ?? '—'}</p>
									</div>
									<div className='border border-gray-100 p-5'>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Pending</p>
										<p className='text-3xl font-extrabold text-gray-900'>
											{OrderData?.filter((o: any) => o.status === 'pending').length ?? '—'}
										</p>
									</div>
									<div className='border border-gray-100 p-5'>
										<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Completed</p>
										<p className='text-3xl font-extrabold text-gray-900'>
											{OrderData?.filter((o: any) => o.status === 'completed').length ?? '—'}
										</p>
									</div>
								</div>
							</div>

							{/* Recent orders */}
							<div>
								<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Recent Activity</p>
								<h2 className='text-base font-extrabold text-gray-900 tracking-tight mb-5'>Recent Orders</h2>
								<RecentOrder
									data={OrderData}
									isLoading={isLoadingOrders}
									ItemsPerPage={itemsPerPage}
									CurrentPage={currentPage}
									setCurrentPage={setCurrentPage}
									pageCount={totalPages}
								/>
							</div>
						</div>
					)}
					{children}
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
