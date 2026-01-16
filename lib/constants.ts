// App constants

// Routes
export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  PRODUCT: (slug: string) => `/products/${slug}`,
  CATEGORIES: "/categories",
  CATEGORY: (slug: string) => `/categories/${slug}`,
  SEARCH: "/search",
  CART: "/cart",
  CHECKOUT: "/checkout",
  CHECKOUT_SHIPPING: "/checkout/shipping",
  CHECKOUT_PAYMENT: "/checkout/payment",
  CHECKOUT_CONFIRMATION: "/checkout/confirmation",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  ACCOUNT: "/account",
  ACCOUNT_ORDERS: "/account/orders",
  ACCOUNT_ORDER: (id: string) => `/account/orders/${id}`,
  ACCOUNT_ADDRESSES: "/account/addresses",
  ACCOUNT_WISHLIST: "/account/wishlist",
  ACCOUNT_SETTINGS: "/account/settings",
  ADMIN: "/admin",
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_CUSTOMERS: "/admin/customers",
  ADMIN_CATEGORIES: "/admin/categories",
  ADMIN_SETTINGS: "/admin/settings",
} as const;

// API endpoints
export const API_ENDPOINTS = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  LOGOUT: "/auth/logout",
  REFRESH_TOKEN: "/auth/refresh",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  PRODUCTS: "/products",
  PRODUCT: (id: string) => `/products/${id}`,
  PRODUCT_BY_SLUG: (slug: string) => `/products/slug/${slug}`,
  FEATURED_PRODUCTS: "/products/featured",
  RELATED_PRODUCTS: (id: string) => `/products/${id}/related`,
  PRODUCT_REVIEWS: (id: string) => `/products/${id}/reviews`,
  CATEGORIES: "/categories",
  CATEGORY: (slug: string) => `/categories/${slug}`,
  CATEGORY_PRODUCTS: (slug: string) => `/categories/${slug}/products`,
  ORDERS: "/orders",
  ORDER: (id: string) => `/orders/${id}`,
  CANCEL_ORDER: (id: string) => `/orders/${id}/cancel`,
  USER_PROFILE: "/users/me",
  USER_ADDRESSES: "/users/me/addresses",
  USER_ADDRESS: (id: string) => `/users/me/addresses/${id}`,
  SEARCH: "/search",
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  PRODUCTS_PER_PAGE: 12,
  ORDERS_PER_PAGE: 10,
  REVIEWS_PER_PAGE: 5,
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  CART: "shophub-cart",
  WISHLIST: "shophub-wishlist",
  RECENTLY_VIEWED: "shophub-recently-viewed",
  AUTH_TOKEN: "shophub-auth-token",
  REFRESH_TOKEN: "shophub-refresh-token",
  USER: "shophub-user",
} as const;

// Query keys for React Query
export const QUERY_KEYS = {
  PRODUCTS: "products",
  PRODUCT: "product",
  FEATURED_PRODUCTS: "featured-products",
  RELATED_PRODUCTS: "related-products",
  CATEGORIES: "categories",
  CATEGORY: "category",
  CATEGORY_PRODUCTS: "category-products",
  ORDERS: "orders",
  ORDER: "order",
  USER: "user",
  ADDRESSES: "addresses",
  REVIEWS: "reviews",
  SEARCH: "search",
} as const;

// Order status colors
export const ORDER_STATUS_COLORS: Record<string, "default" | "primary" | "secondary" | "success" | "warning" | "error" | "info"> = {
  pending: "warning",
  confirmed: "info",
  processing: "primary",
  shipped: "secondary",
  delivered: "success",
  cancelled: "error",
  refunded: "default",
} as const;

// Sort options
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
  { value: "rating", label: "Highest Rated" },
] as const;

// Limits
export const LIMITS = {
  RECENTLY_VIEWED: 10,
  SEARCH_SUGGESTIONS: 5,
  RELATED_PRODUCTS: 4,
  FEATURED_PRODUCTS: 8,
  CART_MAX_QUANTITY: 99,
} as const;