"use client";

import { useState } from "react";
import { Box, Container, Typography, Grid, Drawer, Button, useMediaQuery, useTheme } from "@mui/material";
import { FilterList } from "@mui/icons-material";
import ProductGrid from "@/components/product/ProductGrid";
import { Pagination } from "@/components/shared";
import { categories } from "@/data/categories";
import { Product } from "@/types";

// Mock products
const mockProducts: Product[] = Array.from({ length: 12 }, (_, i) => ({
    id: `p${i + 1}`,
    name: `Product ${i + 1}`,
    slug: `product-${i + 1}`,
    description: "Great product",
    price: 49.99 + i * 10,
    comparePrice: i % 3 === 0 ? 79.99 + i * 10 : undefined,
    images: [],
    category: categories[i % 6],
    categoryId: categories[i % 6].id,
    stock: 50,
    rating: 4 + Math.random(),
    reviewCount: Math.floor(Math.random() * 200),
    isNew: i % 5 === 0,
    isFeatured: i % 4 === 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
}));

export default function ProductsPage() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [filterOpen, setFilterOpen] = useState(false);
    const [page, setPage] = useState(1);

    const FilterContent = () => (
        <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Filters</Typography>
            <Typography variant="subtitle2" sx={{ mt: 2 }}>Categories</Typography>
            {categories.map((cat) => (
                <Typography key={cat.id} variant="body2" sx={{ py: 0.5, cursor: "pointer", "&:hover": { color: "primary.main" } }}>
                    {cat.icon} {cat.name}
                </Typography>
            ))}
            <Typography variant="subtitle2" sx={{ mt: 2 }}>Price Range</Typography>
            <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                <input type="number" placeholder="Min" style={{ width: "50%", padding: 8 }} />
                <input type="number" placeholder="Max" style={{ width: "50%", padding: 8 }} />
            </Box>
        </Box>
    );

    return (
        <Box sx={{ py: 4 }}>
            <Container maxWidth="xl">
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
                    <Typography variant="h4" fontWeight={700}>All Products</Typography>
                    {isMobile && (
                        <Button startIcon={<FilterList />} onClick={() => setFilterOpen(true)}>Filters</Button>
                    )}
                </Box>

                <Grid container spacing={3}>
                    {!isMobile && (
                        <Grid size={{ md: 3 }}>
                            <Box sx={{ position: "sticky", top: 100, bgcolor: "background.paper", borderRadius: 2, border: "1px solid", borderColor: "divider" }}>
                                {FilterContent()}
                            </Box>
                        </Grid>
                    )}
                    <Grid size={{ xs: 12, md: 9 }}>
                        <ProductGrid products={mockProducts} />
                        <Pagination page={page} totalPages={5} onChange={setPage} />
                    </Grid>
                </Grid>

                <Drawer anchor="left" open={filterOpen} onClose={() => setFilterOpen(false)}>
                    <Box sx={{ width: 280 }}>{FilterContent()}</Box>
                </Drawer>
            </Container>
        </Box>
    );
}