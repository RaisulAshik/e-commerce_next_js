"use client";

import { formatPrice } from "@/lib/formatters";
import { useCartStore } from "@/store";
import { ShoppingBagOutlined, Close } from "@mui/icons-material";
import { Drawer, Box, Typography, IconButton, Divider, Button } from "@mui/material";
import Link from "next/link";
import EmptyCart from "./EmptyCart";
import CartItem from "./CartItem";
import { useHydration } from "@/hooks";

export function CartDrawer() {
    const mounted = useHydration();
    const { items, isOpen, closeCart, getTotal, getItemCount, clearCart } = useCartStore();

    const total = mounted ? getTotal() : 0;
    const itemCount = mounted ? getItemCount() : 0;
    const cartItems = mounted ? items : [];

    return (
        <Drawer anchor="right" open={isOpen} onClose={closeCart} PaperProps={{ sx: { width: { xs: "100%", sm: 400 } } }}>
            <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid", borderColor: "divider" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <ShoppingBagOutlined />
                    <Typography variant="h6" fontWeight={600}>Shopping Cart</Typography>
                    <Typography variant="caption" color="text.secondary">({itemCount} items)</Typography>
                </Box>
                <IconButton onClick={closeCart}><Close /></IconButton>
            </Box>

            <Box sx={{ flex: 1, overflow: "auto", p: 2 }}>
                {cartItems.length === 0 ? (
                    <EmptyCart onClose={closeCart} />
                ) : (
                    <>
                        {cartItems.map((item) => (
                            <Box key={item.id}><CartItem item={item} /><Divider /></Box>
                        ))}
                        <Button size="small" color="error" onClick={clearCart} sx={{ mt: 2 }}>Clear Cart</Button>
                    </>
                )}
            </Box>

            {cartItems.length > 0 && (
                <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "divider", bgcolor: "grey.50" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                        <Typography variant="subtitle1">Subtotal</Typography>
                        <Typography variant="h6" fontWeight={700}>{formatPrice(total)}</Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>Shipping and taxes calculated at checkout</Typography>
                    <Button component={Link} href="/checkout" variant="contained" fullWidth size="large" onClick={closeCart} sx={{ mb: 1 }}>Checkout</Button>
                    <Button component={Link} href="/cart" variant="outlined" fullWidth onClick={closeCart}>View Cart</Button>
                </Box>
            )}
        </Drawer>
    );
}

export default CartDrawer;