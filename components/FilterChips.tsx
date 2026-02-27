'use client';

import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

function Chip({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
      disabled
      aria-label={label}
    >
      {label}
      <ChevronDown className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

export function FilterChips() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 }}
      className="flex flex-wrap items-center justify-between gap-3"
      aria-label="Filters row"
    >
      <div className="flex flex-wrap gap-2">
        <Chip label="Headphone Type" />
        <Chip label="Price" />
        <Chip label="Review" />
        <Chip label="Color" />
        <Chip label="Material" />
        <Chip label="Offer" />
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          All Filters <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        disabled
        aria-label="Sort by"
      >
        Sort by <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
}
