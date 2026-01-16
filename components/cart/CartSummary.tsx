import { formatPrice } from "@/lib/formatters";
import { useCartStore } from "@/store";
import { Box, Typography, Divider } from "@mui/material";

// Cart Summary
export function CartSummary() {
  const { getTotal, getItemCount } = useCartStore();
  const total = getTotal();
  const itemCount = getItemCount();

  return (
    <Box sx={{ p: 2, bgcolor: "grey.50", borderRadius: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="body2">Subtotal ({itemCount} items)</Typography>
        <Typography variant="body2" fontWeight={600}>{formatPrice(total)}</Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="body2">Shipping</Typography>
        <Typography variant="body2" color="success.main">Free</Typography>
      </Box>
      <Divider sx={{ my: 1 }} />
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="subtitle1" fontWeight={600}>Total</Typography>
        <Typography variant="subtitle1" fontWeight={700} color="primary">{formatPrice(total)}</Typography>
      </Box>
    </Box>
  );
}

export default CartSummary;