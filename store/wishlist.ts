'use client';

import { create } from 'zustand';
import type { Product } from '@/lib/types';

const LS_KEY = 'wishlist_v1';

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
  items: Product[];
  hydrate: () => void;
  toggle: (product: Product) => void;
  isLiked: (id: number) => boolean;
};

export const useWishlistStore = create<State>((set, get) => ({
  items: [],
  hydrate: () => set({ items: load() }),
  toggle: (product) => {
    const exists = get().items.find((p) => p.id === product.id);
    let next;
    if (exists) {
      next = get().items.filter((p) => p.id !== product.id);
    } else {
      next = [product, ...get().items];
    }
    save(next);
    set({ items: next });
  },
  isLiked: (id) => !!get().items.find((p) => p.id === id),
}));
