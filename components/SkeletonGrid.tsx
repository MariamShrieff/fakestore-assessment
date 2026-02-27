'use client';

import { motion } from 'framer-motion';

export function SkeletonGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading products">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: i * 0.03 }}
          className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
        >
          <div className="rounded-2xl bg-slate-100 p-3">
            <div className="aspect-square w-full animate-pulse rounded-2xl bg-slate-200" />
          </div>
          <div className="mt-4 space-y-3">
            <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-3 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
            <div className="mt-4 flex gap-2">
              <div className="h-10 flex-1 animate-pulse rounded-full bg-slate-200" />
              <div className="h-10 flex-1 animate-pulse rounded-full bg-slate-200" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
