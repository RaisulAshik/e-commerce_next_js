import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services";
import { AddressInput } from "@/types";
import { QUERY_KEYS } from "@/lib/constants";
import toast from "react-hot-toast";

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AddressInput }) =>
      userService.updateAddress(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADDRESSES] });
      toast.success("Address updated successfully");
    },
    onError: () => {
      toast.error("Failed to update address");
    },
  });
}