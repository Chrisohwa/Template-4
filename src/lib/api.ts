// API Data Fetching Utilities for E-Commerce Components
// Connects the new luxury components to your existing API endpoints

// Types based on your API responses
export interface Product {
	id: number;
	name: string;
	slug: string;
	sku: string;
	description: string;
	short_description: string;
	price: string;
	regular_price: string;
	sale_price: string;
	stock_status: string;
	stock_quantity: number;
	rating_count: number;
	average_rating: string;
	status: string;
	type: string;
	images: Array<{
		id: number;
		src: string;
		name: string;
		alt: string;
	}>;
	categories: Array<{
		id: number;
		name: string;
		slug: string;
	}>;
	attributes: Array<{
		id: number;
		name: string;
		options: string[];
	}>;
	date_created: string;
	date_modified: string;
}

export interface Category {
	id: number;
	name: string;
	slug: string;
	description: string;
	parent: number;
	count: number;
	image: {
		id: number;
		src: string;
		name: string;
		alt: string;
	} | null;
}

// API Base URL — absolute when running server-side (Node.js fetch needs it)
const API_BASE =
	typeof window === 'undefined'
		? `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api`
		: '/api';

// Fetch featured products for home page
export async function fetchFeaturedProducts(limit: number = 12): Promise<Product[]> {
	try {
		const response = await fetch(`${API_BASE}/products/home/page`);
		if (!response.ok) throw new Error('Failed to fetch featured products');

		const products: Product[] = await response.json();
		return products.slice(0, limit);
	} catch (error) {
		console.error('Error fetching featured products:', error);
		return [];
	}
}

// Fetch products by category
export async function fetchProductsByCategory(
	categoryId: number,
	page: number = 1,
	perPage: number = 20
): Promise<{ products: Product[]; total: number; totalPages: number }> {
	try {
		const response = await fetch(
			`${API_BASE}/products?category=${categoryId}&page=${page}&per_page=${perPage}`
		);
		if (!response.ok) throw new Error('Failed to fetch category products');

		const products: Product[] = await response.json();
		const total = parseInt(response.headers.get('x-wp-total') || '0');
		const totalPages = parseInt(response.headers.get('x-wp-totalpages') || '0');

		return { products, total, totalPages };
	} catch (error) {
		console.error('Error fetching category products:', error);
		return { products: [], total: 0, totalPages: 0 };
	}
}

// Fetch all products with optional filters
export async function fetchProducts(
	search?: string,
	category?: number,
	page: number = 1,
	perPage: number = 20
): Promise<{ products: Product[]; total: number; totalPages: number }> {
	try {
		const params = new URLSearchParams({
			page: page.toString(),
			per_page: perPage.toString(),
		});

		if (search) params.append('search', search);
		if (category) params.append('category', category.toString());

		const response = await fetch(`${API_BASE}/products?${params}`);
		if (!response.ok) throw new Error('Failed to fetch products');

		const products: Product[] = await response.json();
		const total = parseInt(response.headers.get('x-wp-total') || '0');
		const totalPages = parseInt(response.headers.get('x-wp-totalpages') || '0');

		return { products, total, totalPages };
	} catch (error) {
		console.error('Error fetching products:', error);
		return { products: [], total: 0, totalPages: 0 };
	}
}

// Fetch all categories
export async function fetchCategories(): Promise<Category[]> {
	try {
		const response = await fetch(`${API_BASE}/category`);
		if (!response.ok) throw new Error('Failed to fetch categories');

		const categories: Category[] = await response.json();
		return categories;
	} catch (error) {
		console.error('Error fetching categories:', error);
		return [];
	}
}

// Create order (checkout)
export async function createOrder(orderData: {
	cart: any[];
	user_info: any;
	subTotal: number;
	shippingCost: number;
	discount: number;
	total: number;
	shippingOption: string;
	paymentMethod: string;
	paymentRef?: string;
	type: string;
}): Promise<any> {
	try {
		const response = await fetch(`${API_BASE}/order/add`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				// Add authorization header if needed
				// 'Authorization': `Bearer ${token}`,
			},
			body: JSON.stringify(orderData),
		});

		if (!response.ok) throw new Error('Failed to create order');

		const result = await response.json();
		return result;
	} catch (error) {
		console.error('Error creating order:', error);
		throw error;
	}
}

// Transform API product to component format
export function transformProductForComponent(product: Product): {
	id: string | number;
	title: string;
	price: number;
	salePrice?: number;
	image: string;
	rating?: number;
	reviews?: number;
	isNew?: boolean;
	isSale?: boolean;
	category?: string;
	href: string;
} {
	const isNew = new Date(product.date_created) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // 30 days
	const isSale = !!product.sale_price && product.sale_price !== product.regular_price;
	const price = parseFloat(product.regular_price || product.price);
	const salePrice = product.sale_price ? parseFloat(product.sale_price) : undefined;

	return {
		id: product.id,
		title: product.name,
		price,
		salePrice,
		image: product.images?.[0]?.src || '/images/placeholder.jpg',
		rating: parseFloat(product.average_rating) || 0,
		reviews: product.rating_count || 0,
		isNew,
		isSale,
		category: product.categories?.[0]?.name || '',
		href: `/home-item/product/${product.id}`,
	};
}

// Transform API category to component format
export function transformCategoryForComponent(category: Category): {
	name: string;
	count: number;
	href: string;
} {
	return {
		name: category.name,
		count: category.count,
		href: `/category/${category.slug}`,
	};
}

// Send contact message
export const sendContactMessage = async (contactData: {
	name: string;
	email: string;
	phone?: string;
	subject?: string;
	message: string;
}) => {
	const response = await fetch('/api/contact', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(contactData),
	});

	if (!response.ok) {
		throw new Error('Failed to send contact message');
	}

	return response.json();
};