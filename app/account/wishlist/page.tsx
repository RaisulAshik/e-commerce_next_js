"use client";

import Link from "next/link";
import { Box, Typography, Button } from "@mui/material";
import { EmptyState } from "@/components/shared";
import { useWishlistStore } from "@/store";
import ProductGrid from "@/components/product/ProductGrid";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>My Wishlist</Typography>
        {items.length > 0 && (
          <Button color="error" onClick={clearWishlist}>Clear All</Button>
        )}
      </Box>

      {items.length > 0 ? (
        <ProductGrid products={items} />
      ) : (
        <EmptyState
          icon="❤️"
          title="Your wishlist is empty"
          description="Save items you love to your wishlist"
          action={<Button component={Link} href="/products" variant="contained">Browse Products</Button>}
        />
      )}
    </Box>
  );
}