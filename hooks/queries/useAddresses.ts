import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useAddresses() {
  return useQuery({
    queryKey: [QUERY_KEYS.ADDRESSES],
    queryFn: () => userService.getAddresses(),
  });
}