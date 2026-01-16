import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reviewService } from "@/services";
import { CreateReviewInput } from "@/types";
import { QUERY_KEYS } from "@/lib/constants";
import toast from "react-hot-toast";

export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateReviewInput) => reviewService.createReview(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.REVIEWS, variables.productId] });
      toast.success("Review submitted successfully!");
    },
    onError: () => {
      toast.error("Failed to submit review");
    },
  });
}