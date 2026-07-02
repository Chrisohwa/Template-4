"use client";
export const dynamic = "force-dynamic";
import React, { useState, useMemo } from "react";
import AppLayout from "@src/components/AppLayout";
import Dashboard from "@src/components/Dashboard";
import OrderHistory from "@src/components/OrderHistory";
import PaginationComponent from "@src/components/Reusables/PaginationComponent";
import { Skeleton } from "@heroui/react";
import {
	useCustomer,
	useCustomerOrders,
} from "@src/components/lib/woocommerce";
import Link from "next/link";
import { filterCustomersByEmail, statusStyles } from "@constants";
import useToken from "@src/components/hooks/useToken";
import {
	FiShoppingBag,
	FiChevronRight,
	FiCalendar,
	FiCreditCard,
} from "react-icons/fi";
import dayjs from "dayjs";
import { FormatMoney2 } from "@src/components/Reusables/FormatMoney";
import AppMenu from "@src/components/Navbars/AppMenu";

const Page = () => {
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 10;
	const { email } = useToken();

	const { data: customerData, isLoading: isLoadingCustomer } = useCustomer("");
	const wc_customer_info = useMemo(() => {
		return filterCustomersByEmail(customerData as Woo_Customer_Type[], email);
	}, [customerData, email]);

	const { data: allCustomerOrders, isLoading: isLoadingOrders } =
		useCustomerOrders(wc_customer_info?.id);

	const isTrulyLoading =
		isLoadingCustomer || (wc_customer_info?.id && isLoadingOrders);
	const totalItems = allCustomerOrders?.length || 0;
	const totalPages = Math.ceil(totalItems / itemsPerPage);

	const currentTableData = useMemo(() => {
		if (!allCustomerOrders) return [];
		const start = (currentPage - 1) * itemsPerPage;
		return allCustomerOrders.slice(start, start + itemsPerPage);
	}, [allCustomerOrders, currentPage]);

	const handlePageChange = (data: { selected: number }) => {
		setCurrentPage(data.selected + 1);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const OrderMobileCard = ({ order }: { order: any }) => (
		<Link
			href={`/order/${order.id}`}
			className='border border-gray-100 p-5 mb-3 flex flex-col gap-4 active:bg-gray-50 transition-colors'
		>
			<div className='flex justify-between items-start'>
				<div className='flex flex-col gap-1'>
					<span className='text-[10px] font-bold text-gray-400 uppercase tracking-widest'>Order ID</span>
					<span className='text-sm font-extrabold text-gray-900'>#{order.id}</span>
				</div>
				<div className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${statusStyles[order.status] || 'bg-gray-100 text-gray-600'}`}>
					{order.status.replace('-', ' ')}
				</div>
			</div>

			<div className='grid grid-cols-2 gap-4 border-y border-gray-50 py-3'>
				<div className='flex items-center gap-2'>
					<FiCalendar className='text-gray-400 w-3.5 h-3.5' />
					<span className='text-xs text-gray-600 font-medium'>
						{dayjs(order.date_created).format('DD MMM, YYYY')}
					</span>
				</div>
				<div className='flex items-center gap-2'>
					<FiCreditCard className='text-gray-400 w-3.5 h-3.5' />
					<span className='text-xs text-gray-600 font-medium truncate uppercase'>
						{order.payment_method_title || 'Transfer'}
					</span>
				</div>
			</div>

			<div className='flex justify-between items-center'>
				<div className='flex flex-col'>
					<span className='text-[10px] font-bold text-gray-400 uppercase tracking-widest'>Total Amount</span>
					<span className='text-base font-extrabold text-gray-900'>
						<FormatMoney2 value={parseInt(order.total)} />
					</span>
				</div>
				<div className='w-8 h-8 bg-gray-900 flex items-center justify-center'>
					<FiChevronRight className='text-white w-4 h-4' />
				</div>
			</div>
		</Link>
	);

	const MobileSkeleton = () => (
		<div className='flex flex-col gap-3 md:hidden'>
			{[...Array(4)].map((_, i) => (
				<div key={i} className='border border-gray-100 p-5 space-y-4'>
					<div className='flex justify-between'>
						<Skeleton className='h-4 w-20 bg-gray-100' />
						<Skeleton className='h-5 w-20 bg-gray-100' />
					</div>
					<Skeleton className='h-8 w-full bg-gray-50' />
					<div className='flex justify-between items-end'>
						<Skeleton className='h-5 w-24 bg-gray-100' />
						<Skeleton className='h-8 w-8 bg-gray-100' />
					</div>
				</div>
			))}
		</div>
	);

	return (
		<AppLayout>
			<Dashboard>
				<div className='flex flex-col w-full max-w-6xl mx-auto pb-10 px-0'>
					{/* Header */}
					<div className='mb-8'>
						<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1'>Account</p>
						<h1 className='text-2xl font-extrabold text-gray-900 tracking-tight'>My Orders</h1>
					</div>

					{isTrulyLoading ? (
						<>
							<MobileSkeleton />
							<div className='hidden md:block border border-gray-100 p-8 space-y-4'>
								<Skeleton className='h-5 w-full bg-gray-100' />
								<Skeleton className='h-5 w-full bg-gray-100' />
								<Skeleton className='h-5 w-full bg-gray-100' />
								<Skeleton className='h-5 w-3/4 bg-gray-100' />
							</div>
						</>
					) : currentTableData.length > 0 ? (
						<>
							{/* Mobile list */}
							<div className='md:hidden flex flex-col'>
								{currentTableData.map((order: any) => (
									<OrderMobileCard key={order.id} order={order} />
								))}
							</div>

							{/* Desktop table */}
							<div className='hidden md:block overflow-hidden border border-gray-100'>
								<div className='overflow-x-auto'>
									<table className='min-w-full'>
										<thead>
											<tr className='border-b border-gray-100'>
												{['No', 'Order ID', 'Date', 'Method', 'Status', 'Total', 'Action'].map((head) => (
													<th
														key={head}
														className='px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest'
													>
														{head}
													</th>
												))}
											</tr>
										</thead>
										<tbody className='divide-y divide-gray-50'>
											{currentTableData.map((order: any, i: number) => (
												<tr key={order.id} className='hover:bg-gray-50 transition-colors'>
													<OrderHistory
														index={(currentPage - 1) * itemsPerPage + i + 1}
														_id={order?.id}
														pageCount={totalPages}
														createdAt={order?.date_created}
														paymentMethod={order?.payment_method_title || order?.payment_method}
														status={order?.status}
														total={parseInt(order?.total)}
														currency={'₦'}
													/>
													<td className='px-6 py-4'>
														<Link
															href={`/order/${order.id}`}
															className='inline-flex items-center px-4 py-2 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-colors'
														>
															Details
														</Link>
													</td>
												</tr>
											))}
										</tbody>
									</table>
								</div>
							</div>
						</>
					) : (
						/* Empty state */
						<div className='border border-gray-100 py-24 text-center'>
							<div className='w-16 h-16 bg-[#f5f5f3] flex items-center justify-center mx-auto mb-6'>
								<FiShoppingBag className='text-2xl text-gray-400' />
							</div>
							<p className='text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2'>No Activity</p>
							<h3 className='text-xl font-extrabold text-gray-900 tracking-tight mb-3'>No Orders Yet</h3>
							<p className='text-sm text-gray-500 mb-8 max-w-xs mx-auto'>
								You haven't made any purchases. Start exploring our store today.
							</p>
							<Link
								href='/'
								className='inline-flex items-center bg-gray-900 text-white text-[11px] font-bold tracking-widest uppercase px-8 py-3 hover:bg-black transition-colors'
							>
								Go to Store
							</Link>
						</div>
					)}

					{/* Pagination */}
					{!isTrulyLoading && totalPages > 1 && (
						<div className='mt-10 flex justify-center'>
							<PaginationComponent
								pageCount={totalPages}
								onPageChange={handlePageChange}
								forcePage={currentPage - 1}
							/>
						</div>
					)}
				</div>
			</Dashboard>
			<AppMenu />
		</AppLayout>
	);
};

export default Page;
