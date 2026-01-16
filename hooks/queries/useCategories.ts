import { useQuery } from "@tanstack/react-query";
import { categoryService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useCategories() {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES],
    queryFn: () => categoryService.getCategories(),
  });
}