"use client";

import Link from "next/link";
import { Box, Container, Typography, Grid, Button, Divider, IconButton, TextField } from "@mui/material";
import { Add, Remove, Delete } from "@mui/icons-material";
import { useCartStore } from "@/store";
import { EmptyState } from "@/components/shared";
import { formatPrice } from "@/lib/formatters";

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();
  const total = getTotal();
  const shipping = total > 100 ? 0 : 9.99;
  const tax = total * 0.08;

  if (items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <EmptyState
          icon="🛒"
          title="Your cart is empty"
          description="Looks like you haven't added anything to your cart yet."
          action={<Button component={Link} href="/products" variant="contained">Start Shopping</Button>}
        />
      </Container>
    );
  }

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" fontWeight={700} gutterBottom>Shopping Cart</Typography>
        
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
            {items.map((item) => (
              <Box key={item.id} sx={{ display: "flex", gap: 3, py: 3, borderBottom: "1px solid", borderColor: "divider" }}>
                <Box sx={{ width: 120, height: 120, bgcolor: "grey.100", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem" }}>
                  {item.product.category?.icon || "📦"}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6">{item.product.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{item.product.category?.name}</Typography>
                  <Typography variant="h6" color="primary" sx={{ mt: 1 }}>{formatPrice(item.product.price)}</Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", border: "1px solid", borderColor: "divider", borderRadius: 1 }}>
                      <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Remove /></IconButton>
                      <Typography sx={{ px: 2 }}>{item.quantity}</Typography>
                      <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Add /></IconButton>
                    </Box>
                    <IconButton color="error" onClick={() => removeItem(item.id)}><Delete /></IconButton>
                  </Box>
                </Box>
                <Typography variant="h6" fontWeight={600}>{formatPrice(item.product.price * item.quantity)}</Typography>
              </Box>
            ))}
            <Button color="error" onClick={clearCart} sx={{ mt: 2 }}>Clear Cart</Button>
          </Grid>
          
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ bgcolor: "grey.50", borderRadius: 2, p: 3, position: "sticky", top: 100 }}>
              <Typography variant="h6" gutterBottom>Order Summary</Typography>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography>Subtotal</Typography>
                <Typography>{formatPrice(total)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography>Shipping</Typography>
                <Typography color={shipping === 0 ? "success.main" : "inherit"}>{shipping === 0 ? "Free" : formatPrice(shipping)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                <Typography>Tax</Typography>
                <Typography>{formatPrice(tax)}</Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6" fontWeight={700}>{formatPrice(total + shipping + tax)}</Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
                <TextField size="small" placeholder="Coupon code" fullWidth />
                <Button variant="outlined">Apply</Button>
              </Box>
              <Button component={Link} href="/checkout" variant="contained" fullWidth size="large">
                Proceed to Checkout
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}