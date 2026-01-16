// Recently viewed store
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types";
import { STORAGE_KEYS, LIMITS } from "@/lib/constants";

interface RecentlyViewedState {
  items: Product[];
  
  // Actions
  addItem: (product: Product) => void;
  clearItems: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const { items } = get();
        
        // Remove if already exists
        const filtered = items.filter((item) => item.id !== product.id);
        
        // Add to beginning and limit
        const updated = [product, ...filtered].slice(0, LIMITS.RECENTLY_VIEWED);
        
        set({ items: updated });
      },

      clearItems: () => set({ items: [] }),
    }),
    {
      name: STORAGE_KEYS.RECENTLY_VIEWED,
    }
  )
);

export default useRecentlyViewedStore;