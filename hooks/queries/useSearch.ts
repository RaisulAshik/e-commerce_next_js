import { useQuery } from "@tanstack/react-query";
import { searchService } from "@/services";
import { ProductFilters } from "@/types";
import { QUERY_KEYS } from "@/lib/constants";

export function useSearch(query: string, filters?: ProductFilters) {
  return useQuery({
    queryKey: [QUERY_KEYS.SEARCH, query, filters],
    queryFn: () => searchService.searchProducts(query, filters),
    enabled: query.length >= 2,
  });
}