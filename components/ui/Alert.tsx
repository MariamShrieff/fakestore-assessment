export function Alert({
  title,
  description,
  variant = 'info',
}: {
  title: string;
  description?: string;
  variant?: 'info' | 'error' | 'success';
}) {
  const styles =
    variant === 'error'
      ? 'border-red-200 bg-red-50 text-red-900'
      : variant === 'success'
        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
        : 'border-slate-200 bg-slate-50 text-slate-900';

  return (
    <div className={`rounded-2xl border p-4 ${styles}`} role={variant === 'error' ? 'alert' : 'status'}>
      <p className="font-semibold">{title}</p>
      {description ? <p className="mt-1 text-sm opacity-90">{description}</p> : null}
    </div>
  );
}
