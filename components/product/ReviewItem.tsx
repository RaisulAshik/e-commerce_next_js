"use client";
import { Box, Typography, Chip } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { Review } from "@/types";
import { Rating } from "../shared";
import { formatDate } from "@/lib/formatters";
// ReviewItem
export function ReviewItem({ review }: { review: Review }) {
  return (
    <Box sx={{ py: 2, borderBottom: "1px solid", borderColor: "divider" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="subtitle2">{review.userName}</Typography>
          {review.isVerified && (
            <Chip
              label="Verified"
              size="small"
              color="success"
              variant="outlined"
              icon={<CheckCircle />}
            />
          )}
        </Box>
        <Typography variant="caption" color="text.secondary">
          {formatDate(review.createdAt)}
        </Typography>
      </Box>
      <Rating value={review.rating} showCount={false} />
      {review.title && (
        <Typography variant="subtitle2" sx={{ mt: 1 }}>
          {review.title}
        </Typography>
      )}
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {review.comment}
      </Typography>
    </Box>
  );
}
export default ReviewItem;