"use client";
import { Chip } from "@mui/material";
// StockBadge
export function StockBadge({ stock }: { stock: number }) {
  const inStock = stock > 0;
  return (
    <Chip
      label={inStock ? `In Stock (${stock})` : "Out of Stock"}
      color={inStock ? "success" : "error"}
      size="small"
    />
  );
}
export default StockBadge;