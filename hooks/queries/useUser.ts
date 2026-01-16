import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services";
import { QUERY_KEYS } from "@/lib/constants";

export function useUser() {
  return useQuery({
    queryKey: [QUERY_KEYS.USER],
    queryFn: () => userService.getProfile(),
  });
}