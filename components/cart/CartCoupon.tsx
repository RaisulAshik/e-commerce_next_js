import { Box, Button } from "@mui/material";

// Cart Coupon
export function CartCoupon() {
    return (
        <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
            <input type="text" placeholder="Coupon code" style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid #e0e0e0", fontSize: "0.875rem", outline: "none" }} />
            <Button variant="outlined" size="small">Apply</Button>
        </Box>
    );
}

export default CartCoupon;