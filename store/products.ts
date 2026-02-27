'use client';

import { create } from 'zustand';
import type { Product } from '@/lib/types';

const LS_KEY = 'custom_products_v1';

function load(): Product[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(items: Product[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(items));
  } catch {}
}

type State = {
  custom: Product[];
  hydrate: () => void;
  addCustom: (p: Omit<Product, 'id'>) => Product;
  removeCustom: (id: number) => void;
  clearCustom: () => void;
};

export const useProductsStore = create<State>((set, get) => ({
  custom: [],
  hydrate: () => set({ custom: load() }),
  addCustom: (p) => {
    const id = Date.now();
    const product: Product = { id, ...p };
    const next = [product, ...get().custom];
    save(next);
    set({ custom: next });
    return product;
  },
  removeCustom: (id) => {
    const next = get().custom.filter((p) => p.id !== id);
    save(next);
    set({ custom: next });
  },
  clearCustom: () => {
    save([]);
    set({ custom: [] });
  },
}));
