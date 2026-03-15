'use client';

import { createContext, useContext } from 'react';
import { useCartStore } from '@/hooks/useCart';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const cart = useCartStore();
  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
};

export const useCartContext = () => useContext(CartContext);
