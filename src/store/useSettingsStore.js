import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultSettings = {
  storeName: "BakeryPOS Systems",
  address: "100 Baker Street, San Francisco, CA 94104",
  phone: "+1 (555) 000-0000",
  currency: "$",
  taxRate: 10, // 10% tax
  themeAccent: "amber", // amber, emerald, violet, rose, indigo
};

export const useSettingsStore = create(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      
      updateSettings: (newSettings) => {
        set({
          settings: { ...get().settings, ...newSettings }
        });
      },
      
      resetSettings: () => set({ settings: defaultSettings }),
    }),
    {
      name: 'bakery-settings-storage',
    }
  )
);
