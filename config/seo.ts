// SEO configuration
import { siteConfig } from "./site";

export const seoConfig = {
  titleTemplate: `%s | ${siteConfig.name}`,
  defaultTitle: siteConfig.name,
  description: siteConfig.description,
  canonical: siteConfig.url,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    handle: "@shophub",
    site: "@shophub",
    cardType: "summary_large_image",
  },
};

// Page-specific SEO
export const pageSeo = {
  home: {
    title: "Home",
    description: "Discover your perfect style with our curated collection of premium products.",
  },
  products: {
    title: "Products",
    description: "Browse our wide selection of products across multiple categories.",
  },
  cart: {
    title: "Shopping Cart",
    description: "Review your cart and proceed to checkout.",
  },
  checkout: {
    title: "Checkout",
    description: "Complete your purchase securely.",
  },
  login: {
    title: "Login",
    description: "Sign in to your account.",
  },
  register: {
    title: "Create Account",
    description: "Create a new account to start shopping.",
  },
  account: {
    title: "My Account",
    description: "Manage your account settings and view orders.",
  },
};

export default seoConfig;