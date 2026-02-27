import { Star } from 'lucide-react';

export function Stars({ value, count }: { value: number; count?: number }) {
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-1" aria-label={`Rating ${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < full ? 'fill-brand-700 text-brand-700' : 'text-slate-300'}`}
          aria-hidden="true"
        />
      ))}
      {typeof count === 'number' ? <span className="ml-1 text-sm text-slate-600">({count})</span> : null}
    </div>
  );
}
