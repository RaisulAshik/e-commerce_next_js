import { useQuery } from "@tanstack/react-query";
import { reviewService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useReviews(productId: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.REVIEWS, productId],
    queryFn: () => reviewService.getReviews(productId),
    enabled: !!productId,
  });
}