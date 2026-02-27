'use client';

import { Button } from '@/components/ui/Button';
import { clamp } from '@/lib/utils';

function getWindow(page: number, total: number, windowSize = 5) {
  const size = Math.min(windowSize, total);
  let start = page - Math.floor(size / 2);
  start = Math.max(1, start);
  let end = start + size - 1;
  if (end > total) {
    end = total;
    start = Math.max(1, end - size + 1);
  }
  return { start, end };
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (next: number) => void;
}) {
  const total = Math.max(1, totalPages);
  const canPrev = page > 1;
  const canNext = page < total;
  const { start, end } = getWindow(page, total, 5);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="Pagination">
      <div className="text-sm text-slate-600">
        Page <span className="font-semibold text-slate-900">{page}</span> of{' '}
        <span className="font-semibold text-slate-900">{total}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          onClick={() => onPageChange(clamp(page - 1, 1, total))}
          disabled={!canPrev}
          aria-label="Previous page"
          className="rounded-full"
        >
          Prev
        </Button>

        {start > 1 ? (
          <>
            <button
              type="button"
              className="h-10 min-w-10 rounded-full px-4 text-sm font-semibold bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              onClick={() => onPageChange(1)}
              aria-label="Go to page 1"
            >
              1
            </button>
            <span className="px-1 text-slate-500" aria-hidden="true">…</span>
          </>
        ) : null}

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={
              'h-10 min-w-10 rounded-full px-4 text-sm font-semibold ring-1 ring-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ' +
              (p === page ? 'bg-brand-800 text-white ring-brand-800' : 'bg-white text-slate-800 hover:bg-slate-50')
            }
          >
            {p}
          </button>
        ))}

        {end < total ? (
          <>
            <span className="px-1 text-slate-500" aria-hidden="true">…</span>
            <button
              type="button"
              className="h-10 min-w-10 rounded-full px-4 text-sm font-semibold bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              onClick={() => onPageChange(total)}
              aria-label={`Go to page ${total}`}
            >
              {total}
            </button>
          </>
        ) : null}

        <Button
          type="button"
          onClick={() => onPageChange(clamp(page + 1, 1, total))}
          disabled={!canNext}
          aria-label="Next page"
          className="rounded-full"
        >
          Next
        </Button>
      </div>
    </nav>
  );
}
