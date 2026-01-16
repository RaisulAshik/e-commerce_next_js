import { useQuery } from "@tanstack/react-query";
import { categoryService } from "@/services";
import { ProductFilters } from "@/types";
import { QUERY_KEYS } from "@/lib/constants";

export function useCategoryProducts(slug: string, filters?: ProductFilters) {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORY_PRODUCTS, slug, filters],
    queryFn: () => categoryService.getCategoryProducts(slug, filters),
    enabled: !!slug,
  });
}