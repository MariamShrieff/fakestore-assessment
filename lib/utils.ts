import { clsx } from 'clsx';

export function cn(...inputs: Array<string | undefined | null | false>) {
  return clsx(inputs);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

export function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}
