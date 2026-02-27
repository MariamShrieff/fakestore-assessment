'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProductsData } from '@/lib/useProducts';
import { SkeletonDetails } from '@/components/SkeletonDetails';
import { Alert } from '@/components/ui/Alert';
import { ProductDetailsClient } from './ProductDetailsClient';

export default function ProductDetailsPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const idRaw = params?.id;
  const id = Number(idRaw);

  const { products, loading } = useProductsData();

  const product = useMemo(() => {
    if (!Number.isFinite(id)) return null;
    return products.find((p) => p.id === id) ?? null;
  }, [products, id]);

  if (loading) return <SkeletonDetails />;

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Alert
          variant="error"
          title="Product not found"
          description="This product ID is not available (maybe deleted from Dashboard)."
        />
        <button
          type="button"
          onClick={() => router.push('/products')}
          className="rounded-full bg-brand-800 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          Back to products
        </button>
      </div>
    );
  }

  return <ProductDetailsClient product={product} />;
}
