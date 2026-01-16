import toast from "react-hot-toast";

export function useSnackbar() {
  return {
    success: (message: string) => toast.success(message),
    error: (message: string) => toast.error(message),
    info: (message: string) => toast(message),
    loading: (message: string) => toast.loading(message),
    dismiss: () => toast.dismiss(),
  };
}

export default useSnackbar;