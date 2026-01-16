// Navigation configuration
import { ROUTES } from "@/lib/constants";

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  key?: string; // Translation key
  children?: NavItem[];
}

// Main navigation
export const mainNavigation: NavItem[] = [
  { label: "Home", href: ROUTES.HOME, key: "home" },
  { label: "Shop", href: "/products", key: "shop" },
  { label: "Categories", href: "/categories", key: "categories" },
  { label: "About", href: "/about", key: "about" },
  { label: "Contact", href: "/contact", key: "contact" },
];

// Account navigation
export const accountNavigation: NavItem[] = [
  { label: "Overview", href: ROUTES.ACCOUNT, icon: "Dashboard", key: "dashboard" },
  { label: "Orders", href: ROUTES.ACCOUNT_ORDERS, icon: "ShoppingBag", key: "orders" },
  { label: "Addresses", href: ROUTES.ACCOUNT_ADDRESSES, icon: "LocationOn", key: "addresses" },
  { label: "Wishlist", href: ROUTES.ACCOUNT_WISHLIST, icon: "Favorite", key: "wishlist" },
  { label: "Settings", href: ROUTES.ACCOUNT_SETTINGS, icon: "Settings", key: "settings" },
];

// Admin navigation
export const adminNavigation: NavItem[] = [
  { label: "Dashboard", href: ROUTES.ADMIN, icon: "Dashboard" },
  { label: "Products", href: ROUTES.ADMIN_PRODUCTS, icon: "Inventory" },
  { label: "Orders", href: ROUTES.ADMIN_ORDERS, icon: "ShoppingCart" },
  { label: "Customers", href: ROUTES.ADMIN_CUSTOMERS, icon: "People" },
  { label: "Categories", href: ROUTES.ADMIN_CATEGORIES, icon: "Category" },
  { label: "Settings", href: ROUTES.ADMIN_SETTINGS, icon: "Settings" },
];

// Footer navigation
export const footerNavigation = {
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQs", href: "/faqs" },
    { label: "Blog", href: "/blog" },
  ],
  customerService: [
    { label: "My Account", href: ROUTES.ACCOUNT },
    { label: "Order Tracking", href: ROUTES.ACCOUNT_ORDERS },
    { label: "Returns", href: "/returns" },
    { label: "Shipping Info", href: "/shipping" },
  ],
  categories: [
    { label: "Clothing", href: "/categories/clothing" },
    { label: "Footwear", href: "/categories/footwear" },
    { label: "Electronics", href: "/categories/electronics" },
    { label: "Jewelry", href: "/categories/jewelry" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export default mainNavigation;