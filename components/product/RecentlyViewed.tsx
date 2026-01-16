
"use client";
import { Box, Grid, Typography } from "@mui/material";
import { Product } from "@/types";
import ProductCard from "./ProductCard";

// RecentlyViewed
export function RecentlyViewed({ products }: { products: Product[] }) {
    if (products.length === 0) return null;
    return (
        <Box sx={{ mt: 6 }}>
            <Typography variant="h5" fontWeight={600} gutterBottom>
                Recently Viewed
            </Typography>
            <Grid container spacing={3}>
                {products.slice(0, 4).map((product) => (
                    <Grid size={{ xs: 6, sm: 3 }} key={product.id}>
                        <ProductCard product={product} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

export default RecentlyViewed;