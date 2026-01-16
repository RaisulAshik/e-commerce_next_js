import { formatPrice } from "@/lib/formatters";
import { useCartStore } from "@/store";
import { Remove, Add, Delete } from "@mui/icons-material";
import { Box, Typography, IconButton } from "@mui/material";
import { CartItem as CartItemType } from "@/types";

// Cart Item Row
export function CartItem({ item }: { item: CartItemType }) {
    const { updateQuantity, removeItem } = useCartStore();

    return (
        <Box sx={{ display: "flex", gap: 2, py: 2 }}>
            <Box sx={{ width: 80, height: 80, bgcolor: "grey.100", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>
                {item.product.category.icon}
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="subtitle2" fontWeight={600} noWrap>{item.product.name}</Typography>
                <Typography variant="caption" color="text.secondary">{item.product.category.name}</Typography>
                <Typography variant="subtitle2" color="primary" fontWeight={600}>{formatPrice(item.product.price)}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity - 1)} sx={{ bgcolor: "grey.100" }}><Remove fontSize="small" /></IconButton>
                    <Typography variant="body2" sx={{ minWidth: 24, textAlign: "center" }}>{item.quantity}</Typography>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity + 1)} sx={{ bgcolor: "grey.100" }}><Add fontSize="small" /></IconButton>
                    <IconButton size="small" onClick={() => removeItem(item.id)} color="error" sx={{ ml: "auto" }}><Delete fontSize="small" /></IconButton>
                </Box>
            </Box>
        </Box>
    );
}
export default CartItem;