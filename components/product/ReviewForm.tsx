"use client";
import { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { StarRating } from "../shared";
// ReviewForm
export function ReviewForm({
  onSubmit,
}: {
  onSubmit: (data: { rating: number; comment: string }) => void;
}) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  return (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ rating, comment });
      }}
    >
      <Typography variant="subtitle1" gutterBottom>
        Your Rating
      </Typography>
      <StarRating value={rating} onChange={setRating} />
      <TextField
        fullWidth
        multiline
        rows={4}
        label="Your Review"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        sx={{ my: 2 }}
      />
      <Button type="submit" variant="contained">
        Submit Review
      </Button>
    </Box>
  );
}
export default ReviewForm;