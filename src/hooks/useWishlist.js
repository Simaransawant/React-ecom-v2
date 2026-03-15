'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const storage = typeof window !== 'undefined' ? createJSONStorage(() => localStorage) : undefined;

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      toggleWishlist: (product) => {
        const exists = get().items.some((item) => item.id === product.id);
        set({ items: exists ? get().items.filter((item) => item.id !== product.id) : [...get().items, product] });
      }
    }),
    {
      name: 'wishlist-storage',
      storage
    }
  )
);

export const useWishlist = () => useWishlistStore();
