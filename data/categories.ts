// Categories data
import { CategoryWithSubcategories } from "@/types";

export const categories: CategoryWithSubcategories[] = [
  {
    id: "1",
    name: "Fashion",
    slug: "fashion",
    icon: "👕",
    color: "#fff3e0",
    productCount: 1234,
    image: "/images/categories/fashion.jpg",
    subcategories: [
      { id: "1-1", name: "Men's Clothing", slug: "mens-clothing", categoryId: "1" },
      { id: "1-2", name: "Women's Clothing", slug: "womens-clothing", categoryId: "1" },
      { id: "1-3", name: "Kids' Wear", slug: "kids-wear", categoryId: "1" },
      { id: "1-4", name: "Sportswear", slug: "sportswear", categoryId: "1" },
      { id: "1-5", name: "Winter Wear", slug: "winter-wear", categoryId: "1" },
    ],
  },
  {
    id: "2",
    name: "Footwear",
    slug: "footwear",
    icon: "👟",
    color: "#e3f2fd",
    productCount: 856,
    image: "/images/categories/footwear.jpg",
    subcategories: [
      { id: "2-1", name: "Sneakers", slug: "sneakers", categoryId: "2" },
      { id: "2-2", name: "Formal Shoes", slug: "formal-shoes", categoryId: "2" },
      { id: "2-3", name: "Boots", slug: "boots", categoryId: "2" },
      { id: "2-4", name: "Sandals", slug: "sandals", categoryId: "2" },
      { id: "2-5", name: "Sports Shoes", slug: "sports-shoes", categoryId: "2" },
    ],
  },
  {
    id: "3",
    name: "Accessories",
    slug: "accessories",
    icon: "👜",
    color: "#fce4ec",
    productCount: 642,
    image: "/images/categories/accessories.jpg",
    subcategories: [
      { id: "3-1", name: "Bags & Wallets", slug: "bags-wallets", categoryId: "3" },
      { id: "3-2", name: "Belts", slug: "belts", categoryId: "3" },
      { id: "3-3", name: "Sunglasses", slug: "sunglasses", categoryId: "3" },
      { id: "3-4", name: "Hats & Caps", slug: "hats-caps", categoryId: "3" },
      { id: "3-5", name: "Scarves", slug: "scarves", categoryId: "3" },
    ],
  },
  {
    id: "4",
    name: "Electronics",
    slug: "electronics",
    icon: "📱",
    color: "#e8f5e9",
    productCount: 567,
    image: "/images/categories/electronics.jpg",
    subcategories: [
      { id: "4-1", name: "Smartphones", slug: "smartphones", categoryId: "4" },
      { id: "4-2", name: "Laptops", slug: "laptops", categoryId: "4" },
      { id: "4-3", name: "Tablets", slug: "tablets", categoryId: "4" },
      { id: "4-4", name: "Headphones", slug: "headphones", categoryId: "4" },
      { id: "4-5", name: "Smartwatches", slug: "smartwatches", categoryId: "4" },
    ],
  },
  {
    id: "5",
    name: "Jewelry",
    slug: "jewelry",
    icon: "💎",
    color: "#f3e5f5",
    productCount: 425,
    image: "/images/categories/jewelry.jpg",
    subcategories: [
      { id: "5-1", name: "Rings", slug: "rings", categoryId: "5" },
      { id: "5-2", name: "Necklaces", slug: "necklaces", categoryId: "5" },
      { id: "5-3", name: "Earrings", slug: "earrings", categoryId: "5" },
      { id: "5-4", name: "Bracelets", slug: "bracelets", categoryId: "5" },
      { id: "5-5", name: "Watches", slug: "watches", categoryId: "5" },
    ],
  },
  {
    id: "6",
    name: "Home",
    slug: "home",
    icon: "🏠",
    color: "#e0f7fa",
    productCount: 328,
    image: "/images/categories/home.jpg",
    subcategories: [
      { id: "6-1", name: "Furniture", slug: "furniture", categoryId: "6" },
      { id: "6-2", name: "Decor", slug: "decor", categoryId: "6" },
      { id: "6-3", name: "Kitchen", slug: "kitchen", categoryId: "6" },
      { id: "6-4", name: "Bedding", slug: "bedding", categoryId: "6" },
      { id: "6-5", name: "Lighting", slug: "lighting", categoryId: "6" },
    ],
  },
];

export const categoryCards = categories.map((cat) => ({
  id: cat.id,
  name: cat.name,
  slug: cat.slug,
  icon: cat.icon,
  color: cat.color,
  productCount: cat.productCount,
  image: cat.image,
}));

export default categories;