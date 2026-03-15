'use client';

import { createContext, useContext } from 'react';
import { useWishlistStore } from '@/hooks/useWishlist';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const wishlist = useWishlistStore();
  return <WishlistContext.Provider value={wishlist}>{children}</WishlistContext.Provider>;
};

export const useWishlistContext = () => useContext(WishlistContext);
