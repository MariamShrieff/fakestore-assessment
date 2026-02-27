'use client';

import Image from 'next/image';
import { Protected } from '@/components/Protected';
import { useCartStore } from '@/store/cart';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const remove = useCartStore((s) => s.remove);
  const setQty = useCartStore((s) => s.setQty);
  const clear = useCartStore((s) => s.clear);

  const list = Object.values(items);
  const total = list.reduce((sum, it) => sum + it.product.price * it.quantity, 0);

  return (
    <Protected>
      <section className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Cart</h1>
          <p className="text-sm text-slate-600">Update quantities, remove items, and view total.</p>
        </header>

        {list.length === 0 ? (
          <Alert title="Your cart is empty" description="Add products from the Products page." />
        ) : (
          <>
            <div className="space-y-4">
              {list.map((it) => (
                <article
                  key={it.product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="relative h-24 w-24 flex-none overflow-hidden rounded-xl bg-slate-50">
                    <Image
                      src={it.product.image}
                      alt={it.product.title}
                      fill
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="truncate text-sm font-semibold">{it.product.title}</h2>
                    <p className="mt-1 text-sm text-slate-600">{formatCurrency(it.product.price)}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="sr-only" htmlFor={`qty-${it.product.id}`}>Quantity</label>
                    <Input
                      id={`qty-${it.product.id}`}
                      type="number"
                      min={1}
                      className="w-24"
                      value={it.quantity}
                      onChange={(e) => setQty(it.product.id, Number(e.target.value))}
                    />
                    <Button
                      type="button"
                      className="bg-slate-900 hover:bg-slate-800 active:bg-slate-950"
                      onClick={() => remove(it.product.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-lg font-bold">Total: {formatCurrency(total)}</p>
              <Button type="button" onClick={clear} className="bg-red-600 hover:bg-red-700 active:bg-red-800">
                Clear cart
              </Button>
            </div>
          </>
        )}
      </section>
    </Protected>
  );
}
