'use client';

import { motion } from 'framer-motion';
import { SafeImage } from '@/components/SafeImage';
import { Button } from '@/components/ui/Button';

export function HeroBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl bg-[#f6e8df] shadow-soft"
      aria-label="Promotion"
    >
      <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-4xl">
            Grab Upto 50% Off On <br className="hidden sm:block" />
            Selected Headphone
          </h1>
          <Button className="rounded-full px-8 py-3 text-base font-semibold bg-brand-800 hover:bg-brand-900">
            Buy Now
          </Button>
        </div>

        <div className="relative h-56 w-full sm:h-72">
          <SafeImage
            src="https://source.unsplash.com/dSotIFys51o/1200x800"
            alt="Headphones"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#f6e8df]/60" aria-hidden="true" />
        </div>
      </div>
    </motion.section>
  );
}
