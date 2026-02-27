'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { useProductsStore } from '@/store/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function UserPage() {
  const router = useRouter();
  const { isAuthed, username, logout } = useAuthStore();
  const { custom, hydrate } = useProductsStore();

  useEffect(() => {
    hydrate();
    if (!isAuthed) router.replace('/login');
  }, [hydrate, isAuthed, router]);

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">User</h1>
          <p className="text-sm text-slate-600">Signed in as <span className="font-semibold">{username}</span></p>
        </div>
        <div className="flex gap-2">
          <Button className="rounded-full" onClick={() => router.push('/dashboard')}>Dashboard</Button>
          <Button className="rounded-full bg-brand-800 hover:bg-brand-900" onClick={() => { logout(); router.push('/login'); }}>
            Logout
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-extrabold">Your created products</h2>
        {custom.length === 0 ? (
          <p className="text-sm text-slate-600">No custom products yet. Add one from Dashboard.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {custom.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
