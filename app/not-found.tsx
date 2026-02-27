import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">404 – Not Found</h1>
      <p className="text-slate-600">The page you are looking for doesn&apos;t exist.</p>
      <Link href="/products" className="text-brand-700 underline">Back to products</Link>
    </div>
  );
}
