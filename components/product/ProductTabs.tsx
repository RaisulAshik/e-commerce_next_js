"use client";

import { Product } from "@/types";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import { useState } from "react";
import { ProductReviews } from "./ProductReviews";

// ProductTabs
export function ProductTabs({ product }: { product: Product }) {
    const [tab, setTab] = useState(0);

    return (
        <Box sx={{ mt: 4 }}>
            <Tabs value={tab} onChange={(_, v) => setTab(v)}>
                <Tab label="Description" />
                <Tab label="Reviews" />
                <Tab label="Shipping" />
            </Tabs>
            <Box sx={{ p: 3 }}>
                {tab === 0 && (
                    <Typography>
                        {product.description || "No description available."}
                    </Typography>
                )}
                {tab === 1 && <ProductReviews productId={product.id} />}
                {tab === 2 && (
                    <Box>
                        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                            Shipping Information
                        </Typography>
                        <Typography variant="body2">
                            Free shipping on orders over $100. Standard delivery 3-5 business
                            days.
                        </Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
}

export default ProductTabs;