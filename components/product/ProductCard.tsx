"use client";

import { useCartStore, useWishlistStore } from "@/store";
import { Product } from "@/types";
import { Favorite, FavoriteBorder, ShoppingCartOutlined } from "@mui/icons-material";
import { Card, Box, Chip, IconButton, CardContent, Typography, Button } from "@mui/material";
import Link from "next/link";
import { PriceDisplay, Rating } from "../shared";
import DiscountBadge from "./DiscountBadge";

// ProductCard
export function ProductCard({ product }: { product: Product }) {
    const { addItem, openCart } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();
    const inWishlist = isInWishlist(product.id);

    return (
        <Card
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    zIndex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.5,
                }}
            >
                {product.comparePrice && (
                    <DiscountBadge
                        originalPrice={product.comparePrice}
                        salePrice={product.price}
                    />
                )}
                {product.isNew && <Chip label="NEW" size="small" color="success" />}
            </Box>
            <IconButton
                onClick={() => toggleItem(product)}
                sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    zIndex: 1,
                    bgcolor: "background.paper",
                }}
            >
                {inWishlist ? <Favorite color="error" /> : <FavoriteBorder />}
            </IconButton>
            <Link
                href={`/products/${product.slug}`}
                style={{ textDecoration: "none" }}
            >
                <Box
                    sx={{
                        height: 220,
                        bgcolor: "grey.100",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "4rem",
                    }}
                >
                    {product.category?.icon || "📦"}
                </Box>
            </Link>
            <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <Link
                    href={`/products/${product.slug}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                >
                    <Typography variant="subtitle2" fontWeight={600} gutterBottom noWrap>
                        {product.name}
                    </Typography>
                </Link>
                <Typography variant="caption" color="text.secondary">
                    {product.category?.name}
                </Typography>
                <Box sx={{ my: 1 }}>
                    <Rating value={product.rating} reviewCount={product.reviewCount} />
                </Box>
                <Box
                    sx={{
                        mt: "auto",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <PriceDisplay
                        price={product.price}
                        comparePrice={product.comparePrice}
                    />
                    <Button
                        variant="contained"
                        size="small"
                        onClick={() => {
                            addItem(product);
                            openCart();
                        }}
                        startIcon={<ShoppingCartOutlined />}
                    >
                        
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
}
export default ProductCard;