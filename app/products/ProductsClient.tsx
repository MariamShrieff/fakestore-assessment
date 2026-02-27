'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/ProductCard';
import type { SortOrder } from '@/components/SortBar';
import { Pagination } from '@/components/Pagination';
import { Alert } from '@/components/ui/Alert';
import { HeroBanner } from '@/components/HeroBanner';
import { FilterChips } from '@/components/FilterChips';
import { RealFilters } from '@/components/RealFilters';

const PAGE_SIZE = 10;

export function ProductsClient({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: string[];
}) {
  const [sort, setSort] = useState<SortOrder>('none');
  const [category, setCategory] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (category) list = list.filter((p) => p.category === category);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }

    if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);

    return list;
  }, [initialProducts, sort, category, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const paged = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  // Keep page in range (avoid setState during render)
  useEffect(() => {
      if (page < 1) setPage(1);
  }, [page, totalPages]);

  return (
    <section className="space-y-8">
      <HeroBanner />
      <FilterChips />

      <div className="space-y-4">
        <h2 className="text-2xl font-extrabold tracking-tight">Headphones For You!</h2>
        <RealFilters
          sort={sort}
          category={category}
          categories={categories}
          search={search}
          onSearchChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          onSortChange={(v) => {
            setSort(v);
            setPage(1);
          }}
          onCategoryChange={(v) => {
            setCategory(v);
            setPage(1);
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <Alert title="No products found" description="Try changing your search or filters." />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {paged.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>

          <div className="pt-2">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </>
      )}
    </section>
  );
}
