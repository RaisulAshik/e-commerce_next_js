"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Typography, Chip, Grid } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { categories } from "@/data/categories";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";

export function CategoryWithProducts() {
  const category = categories[0];
  const subcategories = ["All", "Men's", "Women's", "Kids", "Sportswear"];
  const [activeTab, setActiveTab] = useState(0);
  const fashionProducts: Product[] = [
    { id: "f1", name: "Casual Cotton Shirt", slug: "casual-cotton-shirt", description: "", price: 39.99, comparePrice: 66.99, images: [], category: categories[0], categoryId: "1", stock: 100, rating: 4.8, reviewCount: 156, isNew: false, isFeatured: false, createdAt: "", updatedAt: "" },
    { id: "f2", name: "Summer Floral Dress", slug: "summer-floral-dress", description: "", price: 79, images: [], category: categories[0], categoryId: "1", stock: 50, rating: 4.4, reviewCount: 89, isNew: true, isFeatured: false, createdAt: "", updatedAt: "" },
    { id: "f3", name: "Winter Wool Jacket", slug: "winter-wool-jacket", description: "", price: 149.99, comparePrice: 199.99, images: [], category: categories[0], categoryId: "1", stock: 30, rating: 4.9, reviewCount: 312, isNew: false, isFeatured: false, createdAt: "", updatedAt: "" },
    { id: "f4", name: "Slim Fit Denim Jeans", slug: "slim-fit-denim-jeans", description: "", price: 69, images: [], category: categories[0], categoryId: "1", stock: 80, rating: 4.5, reviewCount: 201, isNew: false, isFeatured: false, createdAt: "", updatedAt: "" },
  ];

  return (
    <Box sx={{ py: 3 }}>
      <Box sx={{ bgcolor: "background.paper", borderRadius: 4, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
        <Box sx={{ px: 3, py: 2, bgcolor: category.color, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="h5" fontWeight={700}>{category.icon} {category.name}</Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {subcategories.map((sub, i) => (
                <Chip key={sub} label={sub} onClick={() => setActiveTab(i)} variant={activeTab === i ? "filled" : "outlined"}
                  sx={{
                    bgcolor: activeTab === i ? "#e65100" : "transparent", color: activeTab === i ? "white" : "#e65100", borderColor: "#e65100",
                    "&:hover": { bgcolor: activeTab === i ? "#e65100" : "rgba(230,81,0,0.1)" }
                  }} />
              ))}
            </Box>
          </Box>
          <Link href={`/categories/${category.slug}`}>
            <Typography color="primary" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>View All Fashion <ArrowForward fontSize="small" /></Typography>
          </Link>
        </Box>
        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {fashionProducts.map((product) => (<Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}><ProductCard product={product} /></Grid>))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

export default CategoryWithProducts;