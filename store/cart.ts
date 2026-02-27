'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/lib/types';

type CartState = {
  items: Record<number, CartItem>;
  add: (product: Product) => void;
  remove: (productId: number) => void;
  setQty: (productId: number, quantity: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: {},
      add: (product) => {
        const items = get().items;
        const existing = items[product.id];
        const quantity = existing ? existing.quantity + 1 : 1;
        set({ items: { ...items, [product.id]: { product, quantity } } });
      },
      remove: (productId) => {
        const items = { ...get().items };
        delete items[productId];
        set({ items });
      },
      setQty: (productId, quantity) => {
        const items = get().items;
        const existing = items[productId];
        if (!existing) return;
        if (quantity <= 0) {
          const next = { ...items };
          delete next[productId];
          set({ items: next });
          return;
        }
        set({ items: { ...items, [productId]: { ...existing, quantity } } });
      },
      clear: () => set({ items: {} }),
    }),
    { name: 'fakestore_cart_v1' },
  ),
);
