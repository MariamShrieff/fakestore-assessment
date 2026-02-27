'use client';

import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import type { SortOrder } from '@/components/SortBar';

export function RealFilters({
  sort,
  category,
  categories,
  search,
  onSearchChange,
  onSortChange,
  onCategoryChange,
}: {
  sort: SortOrder;
  category: string;
  categories: string[];
  search: string;
  onSearchChange: (v: string) => void;
  onSortChange: (v: SortOrder) => void;
  onCategoryChange: (v: string) => void;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-3 lg:items-end">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="search">
          Search
        </label>
        <Input
          id="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title…"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="category">
          Category
        </label>
        <Select id="category" value={category} onChange={(e) => onCategoryChange(e.target.value)}>
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700" htmlFor="sort">
          Sort by
        </label>
        <Select id="sort" value={sort} onChange={(e) => onSortChange(e.target.value as SortOrder)}>
          <option value="none">Default</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </Select>
      </div>
    </div>
  );
}
