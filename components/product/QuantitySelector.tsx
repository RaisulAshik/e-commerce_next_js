"use client";

import { Box, IconButton, Typography } from "@mui/material";

const MinusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  min?: number;
}

export default function QuantitySelector({ value, onChange, max = 99, min = 1 }: QuantitySelectorProps) {
  const handleDecrease = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrease = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        bgcolor: "#fafafa",
        border: "1px solid #e5e5e5",
        borderRadius: 2,
        width: "fit-content",
      }}
    >
      <IconButton
        onClick={handleDecrease}
        disabled={value <= min}
        sx={{ color: value <= min ? "#ddd" : "#999" }}
      >
        <MinusIcon />
      </IconButton>
      <Typography
        sx={{
          px: 3,
          fontSize: 15,
          fontWeight: 500,
          color: "#1a1a1a",
          minWidth: 40,
          textAlign: "center",
        }}
      >
        {value}
      </Typography>
      <IconButton
        onClick={handleIncrease}
        disabled={value >= max}
        sx={{ color: value >= max ? "#ddd" : "#999" }}
      >
        <PlusIcon />
      </IconButton>
    </Box>
  );
}