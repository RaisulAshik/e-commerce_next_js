// Site configuration
export const siteConfig = {
  name: "ShopHub",
  description: "Your one-stop destination for premium products at the best prices",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shophub.com",
  ogImage: "/images/og-image.jpg",
  logo: "/images/logo.svg",
  logoWhite: "/images/logo-white.svg",
  
  contact: {
    email: "support@shophub.com",
    phone: "+1 (555) 123-4567",
    address: "123 Commerce St, New York, NY 10001",
  },
  
  social: {
    facebook: "https://facebook.com/shophub",
    twitter: "https://twitter.com/shophub",
    instagram: "https://instagram.com/shophub",
    youtube: "https://youtube.com/shophub",
  },
  
  features: [
    {
      icon: "🚚",
      title: "Free Shipping",
      description: "On orders over $100",
    },
    {
      icon: "🔄",
      title: "Easy Returns",
      description: "30 day return policy",
    },
    {
      icon: "🔒",
      title: "Secure Payment",
      description: "100% secure checkout",
    },
    {
      icon: "💬",
      title: "24/7 Support",
      description: "Dedicated support team",
    },
  ],
  
  currency: {
    code: "USD",
    symbol: "$",
    locale: "en-US",
  },
  
  shipping: {
    freeShippingThreshold: 100,
    standardRate: 9.99,
    expressRate: 19.99,
  },
  
  tax: {
    rate: 0.08,
  },
};

export default siteConfig;