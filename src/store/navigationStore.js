import { create } from "zustand";
import { persist } from "zustand/middleware";

const useNavigationStore = create(
  persist(
    (set) => ({
      activeNav: 1,
      setActiveNav: (nav) => set({ activeNav: nav }),
    }),
    { name: "nav-store" } // key in localStorage
  )
);

export default useNavigationStore;
