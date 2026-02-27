'use client';

import { Select } from '@/components/ui/Select';

export type SortOrder = 'none' | 'price_asc' | 'price_desc';

export function SortBar({
  sort,
  category,
  categories,
  onSortChange,
  onCategoryChange,
}: {
  sort: SortOrder;
  category: string;
  categories: string[];
  onSortChange: (v: SortOrder) => void;
  onCategoryChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="sort">
          Sort
        </label>
        <Select
          id="sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
        >
          <option value="none">Default</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="category">
          Category
        </label>
        <Select
          id="category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
