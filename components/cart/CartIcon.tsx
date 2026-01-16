import { useCartStore } from "@/store";
import { ShoppingBagOutlined } from "@mui/icons-material";
import { IconButton, Box } from "@mui/material";

// Cart Icon
export function CartIcon() {
  const { getItemCount, openCart } = useCartStore();
  const count = getItemCount();

  return (
    <IconButton onClick={openCart} sx={{ position: "relative" }}>
      <ShoppingBagOutlined />
      {count > 0 && (
        <Box sx={{ position: "absolute", top: 0, right: 0, bgcolor: "error.main", color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: "0.7rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {count}
        </Box>
      )}
    </IconButton>
  );
}
export default CartIcon;