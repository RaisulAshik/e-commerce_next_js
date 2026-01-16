"use client";
import { Product } from "@/types";
import { Box, Typography } from "@mui/material";
import { PriceDisplay, Rating } from "../shared";
import StockBadge from "./StockBadge";

// ProductInfo
export function ProductInfo({ product }: { product: Product }) {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        {product.name}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb:0.25 }}>
        <Rating value={product.rating} reviewCount={product.reviewCount} />
        <Typography variant="body2" color="text.secondary">
          SKU: {product.id.slice(0, 8).toUpperCase()}
        </Typography>
      </Box>
      <PriceDisplay
        price={product.price}
        comparePrice={product.comparePrice}
        size="large"
      />
      <Typography variant="body1" color="text.secondary" sx={{ my: 0.5 }}>
        {product.description || "No description available."}
      </Typography>
      <StockBadge stock={product.stock} />
    </Box>
  );
}
export default ProductInfo;