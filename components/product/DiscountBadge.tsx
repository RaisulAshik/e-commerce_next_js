"use client";
import { formatDiscount } from "@/lib/formatters";
import { Chip } from "@mui/material";
// DiscountBadge
export function DiscountBadge({
    originalPrice,
    salePrice,
}: {
    originalPrice: number;
    salePrice: number;
}) {
    return (
        <Chip
            label={formatDiscount(originalPrice, salePrice)}
            size="small"
            color="error"
        />
    );
}

export default DiscountBadge;

