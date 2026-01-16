import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useProduct(slug: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCT, slug],
    queryFn: () => productService.getProductBySlug(slug),
    enabled: !!slug,
  });
}