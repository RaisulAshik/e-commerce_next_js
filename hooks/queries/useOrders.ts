import { useQuery } from "@tanstack/react-query";
import { orderService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useOrders(page?: number, limit?: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.ORDERS, page, limit],
    queryFn: () => orderService.getOrders(page, limit),
  });
}