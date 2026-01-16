import { useQuery } from "@tanstack/react-query";
import { orderService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useOrder(id: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.ORDER, id],
    queryFn: () => orderService.getOrder(id),
    enabled: !!id,
  });
}