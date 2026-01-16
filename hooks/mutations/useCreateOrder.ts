import { useMutation, useQueryClient } from "@tanstack/react-query";
import { orderService, CreateOrderInput } from "@/services/orderService";
import { useCartStore } from "@/store";
import { QUERY_KEYS } from "@/lib/constants";
import toast from "react-hot-toast";

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const { clearCart } = useCartStore();

  return useMutation({
    mutationFn: (data: CreateOrderInput) => orderService.createOrder(data),
    onSuccess: () => {
      clearCart();
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ORDERS] });
      toast.success("Order placed successfully!");
    },
    onError: () => {
      toast.error("Failed to place order. Please try again.");
    },
  });
}