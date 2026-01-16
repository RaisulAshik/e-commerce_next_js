// Filter store
import { create } from "zustand";
import { ProductFilters } from "@/types";

interface FilterState {
  filters: ProductFilters;

  // Actions
  setFilters: (filters: ProductFilters) => void;
  updateFilter: <K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K]
  ) => void;
  clearFilters: () => void;
  resetFilters: () => void;
}

const defaultFilters: ProductFilters = {
  category: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  rating: undefined,
  sort: "newest",
  search: undefined,
  page: 1,
  limit: 12,
};

export const useFilterStore = create<FilterState>((set, get) => ({
  filters: defaultFilters,

  setFilters: (filters) => set({ filters: { ...get().filters, ...filters } }),

  updateFilter: (key, value) =>
    set({
      filters: {
        ...get().filters,
        [key]: value,
        // page: key !== "page" ? 1 : value, // Reset page when filter changes
      },
    }),

  clearFilters: () =>
    set({
      filters: {
        ...defaultFilters,
        sort: get().filters.sort,
      },
    }),

  resetFilters: () => set({ filters: defaultFilters }),
}));

export default useFilterStore;
