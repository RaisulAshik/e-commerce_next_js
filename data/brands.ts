// Brands data
export interface Brand {
  id: string;
  name: string;
  logo: string;
  slug: string;
}

export const brands: Brand[] = [
  { id: "1", name: "NIKE", logo: "/images/brands/nike.svg", slug: "nike" },
  { id: "2", name: "ADIDAS", logo: "/images/brands/adidas.svg", slug: "adidas" },
  { id: "3", name: "PUMA", logo: "/images/brands/puma.svg", slug: "puma" },
  { id: "4", name: "ZARA", logo: "/images/brands/zara.svg", slug: "zara" },
  { id: "5", name: "H&M", logo: "/images/brands/hm.svg", slug: "hm" },
  { id: "6", name: "GUCCI", logo: "/images/brands/gucci.svg", slug: "gucci" },
  { id: "7", name: "APPLE", logo: "/images/brands/apple.svg", slug: "apple" },
];

export default brands;