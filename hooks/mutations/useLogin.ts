import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services";
import { useAuthStore } from "@/store";
import { LoginRequest } from "@/types";
import toast from "react-hot-toast";

export function useLogin() {
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      login(response.user);
      toast.success("Welcome back!");
    },
    onError: () => {
      toast.error("Invalid email or password");
    },
  });
}