"use client";
import { HeroBanner,  CategoryCards, FeaturedProducts, PromoBanners,  BrandsBar } from "@/components/home";
import { CategoryWithProducts } from "@/components/home/CategoryWithProducts";
import { FeaturesBar } from "@/components/home/FeaturesBar";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturesBar />
      <CategoryCards />
      <FeaturedProducts />
      <PromoBanners />
      <CategoryWithProducts />
      <BrandsBar />
    </>
  );
}