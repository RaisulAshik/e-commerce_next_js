
"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { Rating } from "../shared";
import { formatPrice } from "@/lib/formatters";
import { Product } from "@/types/product";
// ProductCardSmall
export function ProductCardSmall({ product }: { product: Product }) {
    return (
        <Link href={`/products/${product.slug}`} style={{ textDecoration: "none" }}>
            <Box
                sx={{
                    display: "flex",
                    gap: 2,
                    p: 1,
                    "&:hover": { bgcolor: "grey.50" },
                    borderRadius: 1,
                }}
            >
                <Box
                    sx={{
                        width: 60,
                        height: 60,
                        bgcolor: "grey.100",
                        borderRadius: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {product.category?.icon || "📦"}
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" fontWeight={500} noWrap>
                        {product.name}
                    </Typography>
                    <Rating value={product.rating} size="small" showCount={false} />
                    <Typography variant="subtitle2" color="primary" fontWeight={600}>
                        {formatPrice(product.price)}
                    </Typography>
                </Box>
            </Box>
        </Link>
    );
}

export default ProductCardSmall;