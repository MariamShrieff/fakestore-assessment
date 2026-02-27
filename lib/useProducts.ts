'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Product } from '@/lib/types';
import { MOCK_PRODUCTS } from '@/lib/mock';
import { useProductsStore } from '@/store/products';

async function safeFetchJson<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(id);
  }
}

export function useProductsData() {
  const { custom, hydrate } = useProductsStore();
  const [remote, setRemote] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [usingMock, setUsingMock] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      try {
        const data = await safeFetchJson<Product[]>('https://fakestoreapi.com/products');
        if (!alive) return;
        setRemote(data);
        setUsingMock(false);
      } catch {
        if (!alive) return;
        // fallback
        setRemote(MOCK_PRODUCTS);
        setUsingMock(true);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const merged = useMemo(() => {
    const list = remote ?? [];
    // Put custom first
    return [...custom, ...list];
  }, [custom, remote]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    merged.forEach((p) => set.add(p.category));
    return Array.from(set).sort();
  }, [merged]);

  return { products: merged, categories, loading, usingMock };
}
