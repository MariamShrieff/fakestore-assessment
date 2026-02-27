'use client';

import { useEffect } from 'react';
import { useWishlistStore } from '@/store/wishlist';
import { ProductCard } from '@/components/ProductCard';
import { motion } from 'framer-motion';

export default function LikedPage() {
  const { items, hydrate } = useWishlistStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight">Liked Items</h1>
        <p className="text-sm text-slate-600">{items.length} item(s)</p>
      </header>

      {items.length === 0 ? (
        <p className="text-slate-600">No liked products yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>
      )}
    </motion.section>
  );
}
