'use client';

import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cart';

export function AddToCartButton({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  return (
    <Button
      type="button"
      className="bg-slate-900 hover:bg-slate-800 active:bg-slate-950"
      onClick={() => add(product)}
    >
      Add to Cart
    </Button>
  );
}
