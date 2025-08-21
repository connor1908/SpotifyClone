import { axiosInstance } from "@/lib/axios";
import { create } from "zustand";

interface AuthStore {
  isLoading: boolean;
  error: string | null;
  isAdmin: boolean;

  checkAdminStatus: () => Promise<void>;
  reset: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isLoading: false,
  error: null,
  isAdmin: false,

  checkAdminStatus: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get("/admin/check");
      set({ isAdmin: response.data.admin });
    } catch (error) {
      set({
        isAdmin: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  reset: () => set({ isLoading: false, error: null, isAdmin: false }),
}));
