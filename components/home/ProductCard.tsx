"use client";
import { formatDiscount } from "@/lib/formatters";
import { useCartStore, useWishlistStore } from "@/store";
import { Product } from "@/types";
import { Favorite, FavoriteBorder, ShoppingCartOutlined } from "@mui/icons-material";
import { Card, Box, IconButton, CardContent, Typography,  Button } from "@mui/material";
import { PriceDisplay, Rating } from "../shared";

// Product Card
export function ProductCard({ product }: { product: Product }) {
    const { addItem, openCart } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();
    const inWishlist = isInWishlist(product.id);

    const handleAddToCart = () => { addItem(product); openCart(); };

    return (
        <Card sx={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
            <Box sx={{ position: "absolute", top: 12, left: 12, zIndex: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
                {product.comparePrice && (
                    <Box sx={{ px: 1, py: 0.5, bgcolor: "error.main", color: "white", borderRadius: 1, fontSize: "0.75rem", fontWeight: 600 }}>
                        {formatDiscount(product.comparePrice, product.price)}
                    </Box>
                )}
                {product.isNew && <Box sx={{ px: 1, py: 0.5, bgcolor: "success.main", color: "white", borderRadius: 1, fontSize: "0.75rem", fontWeight: 600 }}>NEW</Box>}
            </Box>
            <IconButton onClick={() => toggleItem(product)} sx={{ position: "absolute", top: 8, right: 8, zIndex: 1, bgcolor: "background.paper", "&:hover": { bgcolor: "grey.100" } }}>
                {inWishlist ? <Favorite color="error" /> : <FavoriteBorder />}
            </IconButton>
            <Box sx={{ height: 220, bgcolor: "grey.100", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem" }}>{product.category.icon}</Box>
            <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom noWrap>{product.name}</Typography>
                <Typography variant="caption" color="text.secondary" gutterBottom>{product.category.name}</Typography>
                <Box sx={{ my: 1 }}><Rating value={product.rating} reviewCount={product.reviewCount} /></Box>
                <Box sx={{ mt: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <PriceDisplay price={product.price} comparePrice={product.comparePrice} />
                    <Button variant="contained" size="small" onClick={handleAddToCart} startIcon={<ShoppingCartOutlined />} sx={{ borderRadius: 2 }}>Add</Button>
                </Box>
            </CardContent>
        </Card>
    );
}

export default ProductCard;
