import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services";
import { ProductFilters } from "@/types";
import { QUERY_KEYS } from "@/lib/constants";

export function useProducts(filters?: ProductFilters) {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, filters],
    queryFn: () => productService.getProducts(filters),
  });
}