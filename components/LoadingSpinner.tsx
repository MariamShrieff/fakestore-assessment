export function LoadingSpinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3" aria-live="polite" aria-busy="true">
      <div
        className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-brand-600"
        aria-hidden="true"
      />
      <span className="text-sm text-slate-700">{label}</span>
    </div>
  );
}
