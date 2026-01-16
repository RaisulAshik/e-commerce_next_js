"use client";
import { useWishlistStore, useCartStore } from "@/store";
import { FavoriteBorder, ShoppingCartOutlined, PersonOutline } from "@mui/icons-material";
import { Box, IconButton, Badge } from "@mui/material";
import Link from "next/link";

// Header Icons
export function HeaderIcons() {
    const { items: wishlistItems } = useWishlistStore();
    const { getItemCount, openCart } = useCartStore();
    const cartCount = getItemCount();

    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton component={Link} href="/account/wishlist">
                <Badge badgeContent={wishlistItems.length} color="error"><FavoriteBorder /></Badge>
            </IconButton>
            <IconButton onClick={openCart}>
                <Badge badgeContent={cartCount} color="error"><ShoppingCartOutlined /></Badge>
            </IconButton>
            <IconButton component={Link} href="/account" sx={{ bgcolor: "grey.200", "&:hover": { bgcolor: "grey.300" } }}>
                <PersonOutline />
            </IconButton>
        </Box>
    );
}

export default HeaderIcons;