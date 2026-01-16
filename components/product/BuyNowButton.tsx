"use client";
import { Product } from "@/types";
import { Button } from "@mui/material";
import { useCartStore } from "@/store";
// BuyNowButton
export function BuyNowButton({ product }: { product: Product }) {
  const { addItem } = useCartStore();
  return (
    <Button
      variant="outlined"
      size="large"
      fullWidth
      onClick={() => {
        addItem(product);
        window.location.href = "/checkout";
      }}
    >
      Buy Now
    </Button>
  );
}

export default BuyNowButton;