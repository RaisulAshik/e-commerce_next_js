"use client";

import { Box, Typography } from "@mui/material";

const sizeOptions = ["xs", "S", "M", "L", "XL", "XXL"];

interface SizeSelectorProps {
  selected: number;
  onChange: (index: number) => void;
  sizes?: string[];
  showGuide?: boolean;
}

export default function SizeSelector({ 
  selected, 
  onChange, 
  sizes = sizeOptions,
  showGuide = true 
}: SizeSelectorProps) {
  return (
    <Box sx={{ mb: 1 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1 }}>SIZE</Typography>
        {showGuide && (
          <Typography 
            sx={{ 
              fontSize: 12, 
              color: "#1a1a1a", 
              textDecoration: "underline", 
              cursor: "pointer",
              "&:hover": { color: "#666" }
            }}
          >
            Size Guide
          </Typography>
        )}
      </Box>
      <Box sx={{ display: "flex", gap: 1 }}>
        {sizes.map((size, i) => (
          <Box
            key={i}
            onClick={() => onChange(i)}
            sx={{
              px: 1.5,
              py: 1.5,
              borderRadius: 2,
              cursor: "pointer",
              bgcolor: selected === i ? "#1a1a1a" : "#fff",
              color: selected === i ? "#fff" : "#666",
              border: selected === i ? "none" : "1px solid #e5e5e5",
              fontSize: 13,
              fontWeight: 500,
              transition: "all 0.2s",
              "&:hover": {
                borderColor: selected === i ? "transparent" : "#1a1a1a",
              },
            }}
          >
            {size}
          </Box>
        ))}
      </Box>
    </Box>
  );
}