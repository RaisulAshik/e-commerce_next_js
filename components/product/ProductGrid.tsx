"use client";

import { Grid, Skeleton } from "@mui/material";
import { ProductCard } from "./ProductCard";
import { Product } from "@/types/product";
import { EmptyState } from "../shared";
// ProductGrid
export function ProductGrid({
    products,
    loading,
}: {
    products: Product[];
    loading?: boolean;
}) {
    if (loading) {
        return (
            <Grid container spacing={3}>
                {[...Array(8)].map((_, i) => (
                    <Grid size={{ xs: 6, sm: 4, md: 3 }} key={i}>
                        <Skeleton
                            variant="rectangular"
                            height={340}
                            sx={{ borderRadius: 2 }}
                        />
                    </Grid>
                ))}
            </Grid>
        );
    }

    if (products.length === 0) {
        return (
            <EmptyState
                icon="📦"
                title="No products found"
                description="Try adjusting your filters"
            />
        );
    }

    return (
        <Grid container spacing={1.25}>
            {products.map((product) => (
                <Grid size={{ xs: 6, sm: 4, md: 3 }} key={product.id}>
                    <ProductCard product={product} />
                </Grid>
            ))}
        </Grid>
    );
}

export default ProductGrid;