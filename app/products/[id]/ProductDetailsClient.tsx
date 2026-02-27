'use client';

import { SafeImage } from '@/components/SafeImage';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Truck, RotateCcw } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Stars } from '@/components/ui/Stars';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cart';
import { useMemo, useState } from 'react';

const COLORS = ['#e76f51', '#1f2937', '#b7c3b0', '#e5e7eb', '#2f5d7c'];

export function ProductDetailsClient({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  const setQty = useCartStore((s) => s.setQty);
  const items = useCartStore((s) => s.items);
  const existingQty = items[product.id]?.quantity ?? 0;

  const [qty, setLocalQty] = useState<number>(Math.max(1, existingQty || 1));
  const [color, setColor] = useState<string>(COLORS[0]);

  const thumbImages = useMemo(() => [product.image, product.image, product.image, product.image], [product.image]);

  const onAdd = () => {
    if (existingQty == 0) add(product);
    setQty(product.id, qty);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="grid gap-8 lg:grid-cols-2 lg:items-start"
    >
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-3xl bg-slate-100 p-6 shadow-soft">
          <div className="relative aspect-square w-full">
            <SafeImage
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-10"
              priority
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {thumbImages.map((src, i) => (
            <button
              key={i}
              type="button"
              className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              aria-label={`Thumbnail ${i + 1}`}
            >
              <SafeImage src={src} alt="" fill sizes="120px" className="object-contain p-4" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/products" className="hover:underline">Electronics</Link></li>
            <li>/</li>
            <li><Link href="/products" className="hover:underline">Audio</Link></li>
            <li>/</li>
            <li className="text-slate-700">Headphones</li>
          </ol>
        </nav>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{product.title}</h1>
          <p className="max-w-xl text-sm text-slate-600">{product.description}</p>
          <Stars value={product.rating?.rate ?? 4.5} count={product.rating?.count ?? 121} />
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-3xl font-extrabold text-slate-900">
            {formatCurrency(product.price)}{' '}
            <span className="text-base font-semibold text-slate-600">or 99.99/month</span>
          </p>
          <p className="mt-1 text-sm text-slate-500">Suggested payments with 6 months special financing</p>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-base font-bold text-slate-900">Choose a Color</p>
          <div className="mt-3 flex items-center gap-3">
            {COLORS.map((c) => {
              const active = c === color;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`h-10 w-10 rounded-full ring-2 ring-offset-2 ${active ? 'ring-brand-700' : 'ring-transparent'} focus-visible:outline-none focus-visible:ring-brand-500`}
                  style={{ backgroundColor: c }}
                  aria-label={`Select color ${c}`}
                />
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full bg-slate-100 p-1">
              <button
                type="button"
                className="h-10 w-10 rounded-full text-xl text-brand-900 hover:bg-white"
                onClick={() => setLocalQty((q) => max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                –
              </button>
              <span className="min-w-10 text-center text-base font-bold text-brand-900" aria-label="Quantity">
                {qty}
              </span>
              <button
                type="button"
                className="h-10 w-10 rounded-full text-xl text-brand-900 hover:bg-white"
                onClick={() => setLocalQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <div className="text-sm">
              <p className="font-semibold text-slate-900">
                Only <span className="text-orange-600">12 Items</span> Left!
              </p>
              <p className="text-slate-600">Don&apos;t miss it</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button className="rounded-full bg-brand-800 px-10 py-3 text-base hover:bg-brand-900">
              Buy Now
            </Button>
            <button
              type="button"
              onClick={onAdd}
              className="rounded-full border-2 border-brand-800 bg-white px-10 py-3 text-base font-semibold text-brand-900 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              Add to Cart
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 text-orange-600" aria-hidden="true" />
            <div>
              <p className="font-bold text-slate-900">Free Delivery</p>
              <p className="text-sm text-slate-600 underline underline-offset-2">
                Enter your Postal code for Delivery Availability
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <RotateCcw className="mt-0.5 h-5 w-5 text-orange-600" aria-hidden="true" />
            <div>
              <p className="font-bold text-slate-900">Return Delivery</p>
              <p className="text-sm text-slate-600">
                Free 30days Delivery Returns. <span className="underline underline-offset-2">Details</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function max(a:number,b:number){ return a>b?a:b; }
