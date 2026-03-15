'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const storage = typeof window !== 'undefined' ? createJSONStorage(() => localStorage) : undefined;

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      addToCart: (product) => {
        const items = get().items;
        const existing = items.find((item) => item.id === product.id);
        if (existing) {
          set({ items: items.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)) });
        } else {
          set({ items: [...items, { ...product, quantity: 1 }] });
        }
      },
      removeFromCart: (id) => set({ items: get().items.filter((item) => item.id !== id) }),
      updateQuantity: (id, quantity) =>
        set({ items: get().items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)) }),
      clearCart: () => set({ items: [], coupon: null }),
      setCoupon: (coupon) => set({ coupon })
    }),
    {
      name: 'cart-storage',
      storage
    }
  )
);

export const useCart = () => useCartStore();
