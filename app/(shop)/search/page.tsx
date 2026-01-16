"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Box, Container, Typography } from "@mui/material";
import ProductGrid from "@/components/product/ProductGrid";
import { EmptyState } from "@/components/shared";
import { categories } from "@/data/categories";
import { Product } from "@/types";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const mockProducts: Product[] = query ? Array.from({ length: 4 }, (_, i) => ({
    id: `search-${i + 1}`,
    name: `${query} Result ${i + 1}`,
    slug: `search-result-${i + 1}`,
    description: "",
    price: 59.99 + i * 20,
    images: [],
    category: categories[i % 6],
    categoryId: categories[i % 6].id,
    stock: 20,
    rating: 4.2 + Math.random() * 0.7,
    reviewCount: Math.floor(Math.random() * 100),
    createdAt: "",
    updatedAt: "",
  })) : [];

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {query ? `Search Results for "${query}"` : "Search Products"}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {mockProducts.length} products found
        </Typography>
        
        {mockProducts.length > 0 ? (
          <ProductGrid products={mockProducts} />
        ) : (
          <EmptyState icon="🔍" title="No results found" description={query ? `No products match "${query}"` : "Enter a search term to find products"} />
        )}
      </Container>
    </Box>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<Box sx={{ p: 4, textAlign: "center" }}>Loading...</Box>}>
      <SearchContent />
    </Suspense>
  );
}