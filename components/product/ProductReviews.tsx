"use client";
import { Box, Button, Typography } from "@mui/material";
import { Review } from "@/types";
import ReviewItem from "./ReviewItem";
// ProductReviews
export function ProductReviews({ productId }: { productId: string }) {
  const mockReviews: Review[] = [
    {
      id: "1",
      productId,
      userId: "u1",
      userName: "John D.",
      rating: 5,
      comment: "Great product!",
      isVerified: true,
      helpfulCount: 12,
      createdAt: new Date().toISOString(),
      updatedAt: "",
    },
    {
      id: "2",
      productId,
      userId: "u2",
      userName: "Sarah M.",
      rating: 4,
      comment: "Good quality, fast shipping.",
      isVerified: true,
      helpfulCount: 8,
      createdAt: new Date().toISOString(),
      updatedAt: "",
    },
  ];

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6">Customer Reviews</Typography>
        <Button variant="outlined">Write a Review</Button>
      </Box>
      {mockReviews.map((review) => (
        <ReviewItem key={review.id} review={review} />
      ))}
    </Box>
  );
}
export default ProductReviews;