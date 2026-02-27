'use client';

import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl space-y-4 py-10">
      <Alert variant="error" title="Something went wrong" description={error.message} />
      <Button type="button" onClick={reset} className="rounded-full bg-brand-800 hover:bg-brand-900">
        Try again
      </Button>
    </div>
  );
}
