'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getCategories, createProduct } from '@/lib/api';
import { Protected } from '@/components/Protected';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Alert } from '@/components/ui/Alert';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.coerce.number().positive('Price must be a positive number'),
  category: z.string().min(1, 'Category is required'),
  image: z.string().url('Must be a valid URL'),
});

type FormValues = z.infer<typeof schema>;

export default function CreateProductPage() {
  const [categories, setCategories] = useState<string[]>([]);
  const [catError, setCatError] = useState<string | null>(null);
  const [serverMsg, setServerMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    let mounted = true;
    setCatError(null);
    getCategories()
      .then((c) => mounted && setCategories(c))
      .catch((e) => mounted && setCatError(e?.message ?? 'Failed to load categories.'));
    return () => {
      mounted = false;
    };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      description: '',
      price: 1,
      category: '',
      image: '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setServerMsg(null);
    try {
      await createProduct(values);
      setServerMsg({ type: 'success', text: 'Product created successfully (Fake Store API response).' });
      reset();
    } catch (e: any) {
      setServerMsg({ type: 'error', text: e?.message ?? 'Failed to create product.' });
    }
  };

  return (
    <Protected>
      <section className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Create Product</h1>
          <p className="text-sm text-slate-600">
            Validates inputs and submits to <code className="rounded bg-slate-100 px-1">POST /products</code>.
          </p>
        </header>

        {catError ? <Alert variant="error" title="Categories error" description={catError} /> : null}
        {serverMsg ? <Alert variant={serverMsg.type} title={serverMsg.text} /> : null}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="title">Title</label>
            <Input id="title" {...register('title')} />
            {errors.title ? <p className="text-sm text-red-700" role="alert">{errors.title.message}</p> : null}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="description">Description</label>
            <Textarea id="description" {...register('description')} />
            {errors.description ? <p className="text-sm text-red-700" role="alert">{errors.description.message}</p> : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700" htmlFor="price">Price</label>
              <Input id="price" type="number" step="0.01" min="0" {...register('price')} />
              {errors.price ? <p className="text-sm text-red-700" role="alert">{errors.price.message}</p> : null}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700" htmlFor="category">Category</label>
              <Select id="category" {...register('category')} disabled={categories.length === 0}>
                <option value="">{categories.length ? 'Select…' : 'Loading…'}</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Select>
              {errors.category ? <p className="text-sm text-red-700" role="alert">{errors.category.message}</p> : null}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="image">Image URL</label>
            <Input id="image" placeholder="https://..." {...register('image')} />
            {errors.image ? <p className="text-sm text-red-700" role="alert">{errors.image.message}</p> : null}
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Submitting…' : 'Create product'}
          </Button>
        </form>
      </section>
    </Protected>
  );
}
