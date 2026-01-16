"use client";

import { Box, Rating as MuiRating, Typography } from "@mui/material";

interface RatingProps {
    value: number;
    reviewCount?: number;
    size?: "small" | "medium" | "large";
    showCount?: boolean;
}

export function Rating({ value, reviewCount, size = "small", showCount = true }: RatingProps) {
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <MuiRating value={value} precision={0.1} size={size} readOnly sx={{ color: "#ffc107" }} />
            {showCount && reviewCount !== undefined && (
                <Typography variant="caption" color="text.secondary">
                    ({reviewCount})
                </Typography>
            )}
        </Box>
    );
}

export default Rating;