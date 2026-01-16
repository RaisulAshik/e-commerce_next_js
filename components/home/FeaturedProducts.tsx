"use client";

import { useState } from "react";
import { Box, Typography, Grid, Tabs, Tab } from "@mui/material";
import { Product } from "@/types";
import { categories } from "@/data/categories";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  const [tab, setTab] = useState(0);
  const mockProducts: Product[] = [
    { id: "1", name: "Nike Air Max 270", slug: "nike-air-max", description: "", price: 129.99, comparePrice: 185.99, images: [], category: categories[1], categoryId: "2", stock: 50, rating: 4.8, reviewCount: 128, isNew: false, isFeatured: true, createdAt: "", updatedAt: "" },
    { id: "2", name: "Leather Tote Bag", slug: "leather-tote", description: "", price: 249, images: [], category: categories[2], categoryId: "3", stock: 25, rating: 4.5, reviewCount: 86, isNew: false, isFeatured: true, createdAt: "", updatedAt: "" },
    { id: "3", name: "Smart Watch Pro", slug: "smart-watch", description: "", price: 399, images: [], category: categories[3], categoryId: "4", stock: 100, rating: 4.9, reviewCount: 234, isNew: true, isFeatured: true, createdAt: "", updatedAt: "" },
    { id: "4", name: "Cotton Casual Shirt", slug: "casual-shirt", description: "", price: 59.99, comparePrice: 74.99, images: [], category: categories[0], categoryId: "1", stock: 200, rating: 4.3, reviewCount: 67, isNew: false, isFeatured: true, createdAt: "", updatedAt: "" },
  ];

  return (
    <Box sx={{ py: 3, bgcolor: "grey.50", mx: "calc(-1 * var(--padding-x))", px: "var(--padding-x)" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 2 }}>
        <Box><Typography variant="h4" fontWeight={700}>Featured Products</Typography><Typography variant="body1" color="text.secondary">Handpicked products just for you</Typography></Box>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}><Tab label="All" /><Tab label="New" /><Tab label="Popular" /><Tab label="Sale" /></Tabs>
      </Box>
      <Grid container spacing={3}>
        {mockProducts.map((product) => (<Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}><ProductCard product={product} /></Grid>))}
      </Grid>
    </Box>
  );
}

export default FeaturedProducts;