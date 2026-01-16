import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services";
import { useAuthStore } from "@/store";
import { RegisterRequest } from "@/types";
import toast from "react-hot-toast";

export function useRegister() {
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (response) => {
      login(response.user);
      toast.success("Account created successfully!");
    },
    onError: () => {
      toast.error("Registration failed. Please try again.");
    },
  });
}