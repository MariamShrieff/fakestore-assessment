'use client';

export function SkeletonDetails() {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start" aria-label="Loading product">
      <div className="space-y-4">
        <div className="rounded-3xl bg-slate-100 p-6 shadow-soft">
          <div className="aspect-square w-full animate-pulse rounded-2xl bg-slate-200" />
        </div>
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <div className="h-6 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
        <div className="h-10 w-1/3 animate-pulse rounded bg-slate-200" />
        <div className="h-12 w-2/3 animate-pulse rounded-full bg-slate-200" />
      </div>
    </div>
  );
}
