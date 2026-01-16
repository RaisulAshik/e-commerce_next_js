import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";
import toast from "react-hot-toast";

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userService.deleteAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADDRESSES] });
      toast.success("Address deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete address");
    },
  });
}