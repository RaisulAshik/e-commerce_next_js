"use client";

import { IconButton } from "@mui/material";
import { useWishlistStore } from "@/store";
import { Product } from "@/types";

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

interface WishlistButtonProps {
  product: Product;
}

export default function WishlistButton({ product }: WishlistButtonProps) {
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  return (
    <IconButton
      onClick={() => toggleItem(product)}
      sx={{
        border: "1px solid #e5e5e5",
        borderRadius: 2,
        width: 56,
        height: 56,
        color: inWishlist ? "#ef4444" : "#1a1a1a",
        transition: "all 0.2s",
        "&:hover": {
          borderColor: "#1a1a1a",
        },
      }}
    >
      <HeartIcon filled={inWishlist} />
    </IconButton>
  );
}