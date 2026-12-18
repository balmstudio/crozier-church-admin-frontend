import type { LoginUser, TenantOption } from "@/types/api";
import { create } from "zustand";

type AuthState = {
  user: LoginUser | null;
  tenant: TenantOption | null;
  setSession: (user: LoginUser, tenant?: TenantOption | null) => void;
  updateUser: (patch: Partial<LoginUser>) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  tenant: null,

  setSession: (user, tenant = null) => set({ user, tenant }),

  updateUser: (patch) => set((s) => ({ user: s.user ? { ...s.user, ...patch } : s.user })),

  clearAuth: () => set({ user: null, tenant: null }),
}));
