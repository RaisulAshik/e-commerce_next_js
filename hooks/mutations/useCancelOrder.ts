import { useMutation, useQueryClient } from "@tanstack/react-query";
import { orderService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";
import toast from "react-hot-toast";

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => orderService.cancelOrder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ORDERS] });
      toast.success("Order cancelled successfully");
    },
    onError: () => {
      toast.error("Failed to cancel order");
    },
  });
}