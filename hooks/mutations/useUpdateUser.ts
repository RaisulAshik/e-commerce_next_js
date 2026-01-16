import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService, UpdateProfileInput } from "@/services/userService";
import { useAuthStore } from "@/store";
import { QUERY_KEYS } from "@/lib/constants";
import toast from "react-hot-toast";

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation({
    mutationFn: (data: UpdateProfileInput) => userService.updateProfile(data),
    onSuccess: (user) => {
      setUser(user);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] });
      toast.success("Profile updated successfully");
    },
    onError: () => {
      toast.error("Failed to update profile");
    },
  });
}