import { Button } from "@mui/material";
import Link from "next/link";
import { EmptyState } from "../shared";

// Empty Cart
export function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <EmptyState
      icon="🛒"
      title="Your cart is empty"
      description="Add some products to your cart to see them here."
      action={
        <Button component={Link} href="/products" variant="contained" onClick={onClose}>
          Start Shopping
        </Button>
      }
    />
  );
}
export default EmptyCart;