import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultSettings = {
  storeName: "HelaPOS Systems",
  address: "Hela POS, Galle Road, Colombo, Sri Lanka",
  phone: "+94 11 234 5678",
  currency: "Rs. ",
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
      name: 'bakery-settings-storage-v4',
    }
  )
);
