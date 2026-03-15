'use client';

import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  login: (payload) => set({ user: payload }),
  register: (payload) => set({ user: payload }),
  logout: () => set({ user: null })
}));

export const useAuth = () => useAuthStore();
