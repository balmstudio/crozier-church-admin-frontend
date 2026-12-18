import { authService } from "@/services/auth.service";
import { useQuery } from "@tanstack/react-query";

export const currentUserQueryKey = ["current-user"] as const;

export const useCurrentUser = () => {
  return useQuery({
    queryKey: currentUserQueryKey,
    queryFn: authService.getCurrentUser,
    retry: false,
    refetchOnWindowFocus: false,
  });
};
