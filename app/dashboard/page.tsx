'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/auth';
import { useProductsStore } from '@/store/products';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Alert } from '@/components/ui/Alert';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthed } = useAuthStore();
  const { addCustom, custom, hydrate, removeCustom, clearCustom } = useProductsStore();
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    hydrate();
    if (!isAuthed) router.replace('/login');
  }, [isAuthed, router, hydrate]);

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('electronics');
  const [image, setImage] = useState('https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg');
  const [description, setDescription] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    const p = Number(price);
    if (!title.trim()) return setMsg('Title is required');
    if (!Number.isFinite(p) || p <= 0) return setMsg('Price must be a positive number');
    if (!category.trim()) return setMsg('Category is required');
    if (!image.trim()) return setMsg('Image URL is required');

    addCustom({
      title: title.trim(),
      price: p,
      category: category.trim(),
      image: image.trim(),
      description: description.trim() || 'Custom product created from dashboard.',
      rating: { rate: 4.5, count: 1 },
    });

    router.push('/products');
  };

  const count = custom.length;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-3xl space-y-6"
    >
      <header className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-600">
          Add / manage products locally (saved in localStorage). They will appear in Products list.
        </p>
      </header>

      {msg ? <Alert variant="error" title={msg} /> : null}

      <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-extrabold">Add product</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Airpods Max" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Price</label>
            <Input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="549" inputMode="decimal" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Category</label>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="electronics">electronics</option>
              <option value="jewelery">jewelery</option>
              <option value="men's clothing">men&apos;s clothing</option>
              <option value="women's clothing">women&apos;s clothing</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Image URL</label>
            <Input value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500"
            placeholder="Optional…"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" className="rounded-full" onClick={() => router.push('/products')}>
            Cancel
          </Button>
          <Button type="submit" className="rounded-full bg-brand-800 hover:bg-brand-900">
            Add Product
          </Button>
        </div>
      </form>

      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold">Your items</h2>
            <p className="text-sm text-slate-600">{count} custom product(s)</p>
          </div>

          <Button
            type="button"
            className="rounded-full bg-red-600 hover:bg-red-700"
            onClick={() => clearCustom()}
            disabled={count === 0}
            aria-label="Delete all custom products"
          >
            Delete all
          </Button>
        </div>

        {count === 0 ? (
          <p className="text-sm text-slate-600">No custom products yet.</p>
        ) : (
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200">
            {custom.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">{p.title}</p>
                  <p className="text-sm text-slate-600">
                    {p.category} • ${p.price}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeCustom(p.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  aria-label={`Delete ${p.title}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </motion.section>
  );
}
