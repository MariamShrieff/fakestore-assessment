'use client';

import React from 'react';

import { SafeImage } from '@/components/SafeImage';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlistStore } from '@/store/wishlist';
import { LinkButton } from '@/components/ui/LinkButton';
import { Button } from '@/components/ui/Button';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { useCartStore } from '@/store/cart';
import { Stars } from '@/components/ui/Stars';

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const add = useCartStore((s) => s.add);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.35) }}
      className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200 hover:shadow-soft"
    >
      <div className="relative rounded-2xl bg-slate-100 p-3">
        <button
          type="button"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          aria-label="Add to wishlist"
        >
          <Heart className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-square w-full">
          <SafeImage
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, 25vw"
            className="object-contain p-6"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-sm font-semibold text-slate-900">{product.title}</h3>
          <p className="text-sm font-bold text-slate-900">{formatCurrency(product.price)}</p>
        </div>

        <p className="line-clamp-1 text-xs text-slate-600">{product.description}</p>

        <div className="flex items-center justify-between gap-2">
          <Stars value={product.rating?.rate ?? 4} count={product.rating?.count ?? 121} />
          <span className="text-xs text-slate-500">{product.category}</span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <LinkButton href={`/products/${product.id}`} className="rounded-full bg-white !text-brand-800 ring-1 ring-brand-800 hover:bg-brand-50">
            View
          </LinkButton>
          <Button
            type="button"
            className="rounded-full bg-brand-800 hover:bg-brand-900"
            onClick={() => add(product)}
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </motion.article>
  );
}