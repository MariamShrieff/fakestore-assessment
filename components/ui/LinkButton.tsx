import Link from 'next/link';
import { cn } from '@/lib/utils';

export function LinkButton({
  href,
  children,
  className,
  prefetch,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  prefetch?: boolean;
}) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={cn(
        'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium',
        'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
        className,
      )}
    >
      {children}
    </Link>
  );
}
