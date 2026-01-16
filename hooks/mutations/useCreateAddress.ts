import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services";
import { AddressInput } from "@/types";
import { QUERY_KEYS } from "@/lib/constants";
import toast from "react-hot-toast";

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AddressInput) => userService.createAddress(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADDRESSES] });
      toast.success("Address added successfully");
    },
    onError: () => {
      toast.error("Failed to add address");
    },
  });
}