import { useMutation, useQueryClient } from "@tanstack/react-query";
import { buildAuthUrl } from "../constants/auth";
import { authService } from "../services/auth.service";
import { clearDevTokens } from "../dev/devToken";
import { useAuthStore } from "../store/authStore";

export const useLogout = () => {
  const queryClient = useQueryClient();
  const clearAuth = useAuthStore((s) => s.clearAuth);

  return useMutation({
    mutationFn: () => authService.logout(),
    onSettled: async () => {
      clearAuth();
      await queryClient.cancelQueries();
      queryClient.clear();
      if (import.meta.env.DEV) {
        clearDevTokens();
        window.location.assign("/dev-login");
        return;
      }
      window.location.assign(buildAuthUrl());
    },
  });
};
