import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useFeaturedProducts(limit?: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.FEATURED_PRODUCTS, limit],
    queryFn: () => productService.getFeaturedProducts(limit),
  });
}