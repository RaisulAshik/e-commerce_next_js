"use client";

import { Box, Typography } from "@mui/material";
import { formatPrice, formatDiscount } from "@/lib/formatters";

interface PriceDisplayProps {
  price: number;
  comparePrice?: number;
  size?: "small" | "medium" | "large";
}

export function PriceDisplay({ price, comparePrice, size = "medium" }: Readonly<PriceDisplayProps>) {
  const fontSize = {
    small: "0.875rem",
    medium: "1.125rem",
    large: "1.5rem",
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Typography sx={{ fontSize: fontSize[size], fontWeight: 700, color: "primary.main" }}>
        {formatPrice(price)}
      </Typography>
      {comparePrice && comparePrice > price && (
        <>
          <Typography
            sx={{
              fontSize: size === "large" ? "1rem" : "0.875rem",
              color: "text.disabled",
              textDecoration: "line-through",
            }}
          >
            {formatPrice(comparePrice)}
          </Typography>
          {/* <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "error.main" }}>
            {formatDiscount(comparePrice, price)}
          </Typography> */}
        </>
      )}
    </Box>
  );
}

export default PriceDisplay;