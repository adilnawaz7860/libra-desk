import { create } from "zustand";

const useStatusStore = create((set) => ({
  status: true, // initial state
  setActiveStatus: () => set((state) => ({ status: !state.status })), // toggle the same state
}));

export default useStatusStore;
