import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/services";
import { useAuthStore, useCartStore, useWishlistStore } from "@/store";
import toast from "react-hot-toast";

export function useLogout() {
  const queryClient = useQueryClient();
  const { logout } = useAuthStore();
  const { clearCart } = useCartStore();
  const { clearWishlist } = useWishlistStore();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      logout();
      clearCart();
      clearWishlist();
      queryClient.clear();
      toast.success("Logged out successfully");
    },
  });
}