'use client';

import Link from 'next/link';
import { Search, ShoppingCart, User, ChevronDown, Phone } from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { useCartStore } from '@/store/cart';
import { cn } from '@/lib/utils';

export function Header() {
  const { isAuthed, username, logout } = useAuthStore();
  const count = Object.values(useCartStore((s) => s.items)).reduce((sum, it) => sum + it.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-brand-800 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs">
          <div className="flex items-center gap-2 opacity-90">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>+001234567890</span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="opacity-90">Get 50% Off on Selected Items</span>
            <span className="opacity-60">|</span>
            <Link href="/products" className="underline underline-offset-2">
              Shop Now
            </Link>
          </div>
          <div className="flex items-center gap-4 opacity-90">
            <button className="inline-flex items-center gap-1">
              Eng <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <button className="inline-flex items-center gap-1">
              Location <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
          <Link href="/products" className="flex items-center gap-2 font-extrabold text-slate-900">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-soft">
              S
            </span>
            <span className="text-lg">Shopcart</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex" aria-label="Primary">
            <Link href="/products" className="hover:text-slate-900">
              Categories <ChevronDown className="ml-1 inline h-4 w-4" aria-hidden="true" />
            </Link>
            <a href="#" className="hover:text-slate-900">Deals</a>
            <a href="#" className="hover:text-slate-900">What&apos;s New</a>
            <a href="#" className="hover:text-slate-900">Delivery</a>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-3">
            <div className="hidden w-full max-w-md items-center gap-2 rounded-full bg-slate-100 px-4 py-2 md:flex">
              <input
                placeholder="Search Product"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
                aria-label="Search products"
                disabled
              />
              <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={isAuthed ? '/user' : '/login'}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
                )}
                aria-label="Account"
              >
                <User className="h-5 w-5" aria-hidden="true" />
                <span className="hidden sm:inline">{isAuthed ? username ?? 'Account' : 'Account'}</span>
              </Link>

              <Link
                href="/liked"
                className="hidden sm:inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Liked
              </Link>

              <Link
                href="/cart"
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
                )}
                aria-label={`Cart with ${count} items`}
              >
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                <span className="hidden sm:inline">Cart</span>
                <span className="ml-1 rounded-full bg-slate-200 px-2 py-0.5 text-xs">{count}</span>
              </Link>

              {isAuthed ? (
                <>
              <Link
                href="/dashboard"
                className={cn(
                  'hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:inline-flex',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
                )}
              >
                Dashboard
              </Link>
                <button
                  onClick={logout}
                  className={cn(
                    'hidden rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:inline-flex',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
                  )}
                >
                  Logout
                </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
