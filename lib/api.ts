import type { Product } from './types';

const BASE = 'https://fakestoreapi.com';

async function fetchJson<T>(path: string, opts?: RequestInit, retries = 2): Promise<T> {
  const url = `${BASE}${path}`;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(url, {
      ...opts,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(opts?.headers ?? {}),
      },
      // Next 15 app router default caching can confuse; we want fresh for demo
      cache: 'no-store',
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`Request failed (${res.status}) ${text}`.trim());
    }
    return (await res.json()) as T;
  } catch (e) {
    if (retries > 0) return await fetchJson<T>(path, opts, retries - 1);
    throw e;
  } finally {
    clearTimeout(id);
  }
}

export async function getProducts() {
  return await fetchJson<Product[]>('/products');
}

export async function getProduct(id: string) {
  return await fetchJson<Product>(`/products/${id}`);
}

export async function getCategories() {
  return await fetchJson<string[]>('/products/categories');
}

export async function login(payload: { username: string; password: string }) {
  return await fetchJson<{ token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function createProduct(payload: Partial<Product>) {
  return await fetchJson<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
