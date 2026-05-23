import { create } from "zustand";
import { persist } from "zustand/middleware";

// Kredensial yang valid
const VALID_NIM = "24090107";
const VALID_PASSWORD = "24090107";

interface AuthState {
  isAuthenticated: boolean;
  nim: string | null;
  login: (nim: string, password: string) => { success: boolean; message: string };
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      nim: null,

      login: (nim: string, password: string) => {
        if (nim.trim() === VALID_NIM && password === VALID_PASSWORD) {
          set({ isAuthenticated: true, nim: nim.trim() });
          return { success: true, message: "Login berhasil! Selamat datang, Irfan." };
        }
        if (nim.trim() !== VALID_NIM) {
          return { success: false, message: "NIM tidak terdaftar di sistem." };
        }
        return { success: false, message: "Password salah. Silakan coba lagi." };
      },

      logout: () => {
        set({ isAuthenticated: false, nim: null });
      },
    }),
    {
      name: "eventhub-auth",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        nim: state.nim,
      }),
    }
  )
);
