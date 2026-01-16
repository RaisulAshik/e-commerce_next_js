"use client";

import { Rating as MuiRating, Box, Typography } from "@mui/material";
import { Star } from "@mui/icons-material";

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  size?: "small" | "medium" | "large";
  label?: string;
}

export function StarRating({ value, onChange, size = "medium", label }: Readonly<StarRatingProps>) {
  return (
    <Box>
      {label && (
        <Typography variant="body2" gutterBottom>
          {label}
        </Typography>
      )}
      <MuiRating
        value={value}
        onChange={(_, newValue) => newValue && onChange(newValue)}
        size={size}
        icon={<Star fontSize="inherit" />}
        emptyIcon={<Star fontSize="inherit" sx={{ opacity: 0.3 }} />}
        sx={{ color: "#ffc107" }}
      />
    </Box>
  );
}

export default StarRating;