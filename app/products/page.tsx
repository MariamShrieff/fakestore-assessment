'use client';

import { ProductsClient } from './ProductsClient';
import { useProductsData } from '@/lib/useProducts';
import { SkeletonGrid } from '@/components/SkeletonGrid';
import { Alert } from '@/components/ui/Alert';

export default function ProductsPage() {
  const { products, categories, loading, usingMock } = useProductsData();

  if (loading) {
    return (
      <section className="space-y-8">
        <div className="rounded-3xl bg-slate-100 p-10 shadow-soft" />
        <SkeletonGrid />
      </section>
    );
  }

  if (!products || products.length === 0) {
    return <Alert variant="error" title="No products available" description="Could not load products from API and fallback is empty." />;
  }

  return (
    <>
      {usingMock ? (
        <div className="mb-6">
          <Alert title="API unreachable" description="Showing offline mock products. Your custom products from Dashboard still work." />
        </div>
      ) : null}
      <ProductsClient initialProducts={products} categories={categories} />
    </>
  );
}
