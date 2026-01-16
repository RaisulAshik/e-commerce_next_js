// Banners data
export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image?: string;
  variant: "gradient" | "dark" | "light";
  gradient?: string;
}

export interface HeroSlide {
  id: string;
  tagline: string;
  title: string;
  description: string;
  primaryButton: { text: string; link: string };
  secondaryButton?: { text: string; link: string };
  background: string;
  image?: string;
  emoji?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    tagline: "NEW COLLECTION 2025",
    title: "Discover Your Perfect Style",
    description: "Explore our curated collection of premium products with up to 50% off on selected items.",
    primaryButton: { text: "Shop Now →", link: "/products" },
    secondaryButton: { text: "Learn More", link: "/about" },
    background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
    emoji: "👗👜👟",
  },
  {
    id: "2",
    tagline: "SUMMER SALE",
    title: "Up to 50% Off Everything",
    description: "Don't miss out on our biggest sale of the season. Limited time only!",
    primaryButton: { text: "Shop Sale →", link: "/products?sale=true" },
    secondaryButton: { text: "View Deals", link: "/deals" },
    background: "linear-gradient(135deg, #e91e63 0%, #f44336 100%)",
    emoji: "🔥💰🎉",
  },
  {
    id: "3",
    tagline: "PREMIUM ELECTRONICS",
    title: "Latest Tech Gadgets",
    description: "Discover cutting-edge technology and smart devices for your modern lifestyle.",
    primaryButton: { text: "Explore Tech →", link: "/categories/electronics" },
    background: "linear-gradient(135deg, #263238 0%, #455a64 100%)",
    emoji: "📱💻⌚",
  },
  {
    id: "4",
    tagline: "FREE SHIPPING",
    title: "Shop With Confidence",
    description: "Enjoy free shipping on all orders over $50. Easy returns within 30 days.",
    primaryButton: { text: "Start Shopping →", link: "/products" },
    secondaryButton: { text: "Learn More", link: "/shipping" },
    background: "linear-gradient(135deg, #00796b 0%, #4db6ac 100%)",
    emoji: "🚚📦✨",
  },
];

export const promoBanners: Banner[] = [
  {
    id: "1",
    title: "Summer Sale",
    subtitle: "LIMITED TIME OFFER",
    description: "Up to 50% off on selected items",
    buttonText: "Shop Now",
    buttonLink: "/products?sale=true",
    variant: "gradient",
    gradient: "linear-gradient(135deg, #9c27b0 0%, #e91e63 100%)",
  },
  {
    id: "2",
    title: "Premium Collection",
    subtitle: "NEW ARRIVALS",
    description: "Discover exclusive designer pieces",
    buttonText: "Explore →",
    buttonLink: "/products?collection=premium",
    variant: "dark",
  },
];

export const heroBanner = heroSlides[0];

export default promoBanners;