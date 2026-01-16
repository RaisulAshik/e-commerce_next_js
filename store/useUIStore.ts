// UI store
import { create } from "zustand";

interface UIState {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isCategoryDropdownOpen: boolean;
  isCartOpen: boolean;
  
  // Actions
  toggleMobileMenu: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleSearch: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  setCategoryDropdownOpen: (open: boolean) => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isCategoryDropdownOpen: false,
  isCartOpen: false,

  toggleMobileMenu: () => set({ isMobileMenuOpen: !get().isMobileMenuOpen }),
  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  
  toggleSearch: () => set({ isSearchOpen: !get().isSearchOpen }),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  
  setCategoryDropdownOpen: (open) => set({ isCategoryDropdownOpen: open }),
  
  toggleCart: () => set({ isCartOpen: !get().isCartOpen }),
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
}));

export default useUIStore;