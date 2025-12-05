"use client";
import { createContext, useContext, useMemo, useState } from 'react';
import type { CartItem, Product } from './types';

interface CartContextValue {
  items: CartItem[];
  add: (product: Product, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  total: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (product: Product, qty: number = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const remove = (productId: string) => setItems((prev) => prev.filter((i) => i.product.id !== productId));
  const setQty = (productId: string, qty: number) => setItems((prev) => prev.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i)));

  const total = useMemo(() => items.reduce((s, i) => s + i.product.price * i.quantity, 0), [items]);

  const value = { items, add, remove, setQty, total };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
