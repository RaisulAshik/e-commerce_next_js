"use client";

import { Box, Typography } from "@mui/material";
import { brands } from "@/data/brands";

export function BrandsBar() {
  return (
    <Box sx={{ py: 3 }}>
      <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3, letterSpacing: 2 }}>TRUSTED BY TOP BRANDS</Typography>
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
        {brands.map((brand) => (
          <Box key={brand.id} sx={{ px: 3, py: 1.5, bgcolor: "grey.100", borderRadius: 2, "&:hover": { bgcolor: "grey.200" }, transition: "all 0.2s" }}>
            <Typography variant="subtitle2" fontWeight={700} color="text.secondary">{brand.name}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default BrandsBar;