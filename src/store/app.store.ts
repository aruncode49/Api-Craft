import { create } from "zustand";

type AppState = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export const useAppStore = create<AppState>((set) => ({
  activeTab: "default",
  setActiveTab: (tab) => set({ activeTab: tab }),
}));