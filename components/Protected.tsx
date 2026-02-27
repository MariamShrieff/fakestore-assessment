'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { Alert } from '@/components/ui/Alert';
import { LinkButton } from '@/components/ui/LinkButton';

export function Protected({ children }: { children: React.ReactNode }) {
  const isAuthed = useAuthStore((s) => s.isAuthed);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthed) {
      // client-side protection (simple + fast)
      router.replace('/login');
    }
  }, [isAuthed, router]);

  if (!isAuthed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Alert
          variant="error"
          title="Access restricted"
          description="You must be logged in to view this page."
        />
        <div className="mt-4">
          <LinkButton href="/login">Go to Login</LinkButton>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
