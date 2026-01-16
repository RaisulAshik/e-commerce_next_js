"use client";

import { Button } from "@mui/material";
import { useCartStore } from "@/store";
import { Product } from "@/types";

const BagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a4 4 0 0 0-8 0v2"/>
  </svg>
);

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
}

export default function AddToCartButton({ product, quantity = 1 }: AddToCartButtonProps) {
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    addItem(product, quantity);
    openCart();
  };

  return (
    <Button
      fullWidth
      onClick={handleAddToCart}
      sx={{
        bgcolor: "#1a1a1a",
        color: "#fff",
        py: 2,
        borderRadius: 2,
        textTransform: "none",
        fontSize: 14,
        fontWeight: 500,
        display: "flex",
        gap: 1.5,
        "&:hover": { bgcolor: "#2d2d2d" },
      }}
    >
      <BagIcon /> Add to cart
    </Button>
  );
}