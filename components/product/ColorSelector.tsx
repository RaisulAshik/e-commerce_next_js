"use client";

import { Box, Typography } from "@mui/material";

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const colorOptions = [
  { name: "Cognac", value: "#c4956a" },
  { name: "Black", value: "#1a1a1a" },
  { name: "Cream", value: "#f5f0e8" },
  { name: "Brown", value: "#6b4423" },
];

interface ColorSelectorProps {
  selected: number;
  onChange: (index: number) => void;
  colors?: { name: string; value: string }[];
}

export default function ColorSelector({ selected, onChange, colors = colorOptions }: ColorSelectorProps) {
  const isDarkColor = (color: string) => {
    return color === "#1a1a1a" || color === "#6b4423";
  };

  const isLightColor = (color: string) => {
    return color === "#f5f0e8";
  };

  return (
    <Box sx={{ mb: 1 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
        <Typography sx={{ fontSize: 12, color: "#999", letterSpacing: 1 }}>COLOR</Typography>
        <Typography sx={{ fontSize: 12, color: "#1a1a1a" }}>{colors[selected].name}</Typography>
      </Box>
      <Box sx={{ display: "flex", gap: 1 }}>
        {colors.map((color, i) => (
          <Box
            key={i}
            onClick={() => onChange(i)}
            sx={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              bgcolor: color.value,
              cursor: "pointer",
              border: selected === i 
                ? "2px solid #1a1a1a" 
                : isLightColor(color.value) 
                  ? "1px solid #e5e5e5" 
                  : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: isDarkColor(color.value) ? "#fff" : "#fff",
              transition: "all 0.2s",
              "&:hover": {
                transform: "scale(1.05)",
              },
            }}
          >
            {selected === i && <CheckIcon />}
          </Box>
        ))}
      </Box>
    </Box>
  );
}