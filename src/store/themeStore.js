import { create } from "zustand";
import { persist } from "zustand/middleware";

const useThemeStore = create(
  persist(
    // persist 사용처 구분 주의
    (set) => ({
      theme: "light",
      toggleTheme: () => {
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" }));
      },
    }),
    {
      name: "theme-storage",
    }
  )
);

export default useThemeStore;
