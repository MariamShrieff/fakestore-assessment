'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { login } from '@/lib/api';
import { useAuthStore } from '@/store/auth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import Link from 'next/link';
import { motion } from 'framer-motion';

const schema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuthStore();
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);

    const local = auth.localUsers[values.username];
    if (local && local.password === values.password) {
      auth.loginLocal({ token: 'local-token', username: values.username });
      router.push('/products');
      return;
    }

    try {
      const res = await login(values);
      auth.loginLocal({ token: res.token, username: values.username });
      router.push('/products');
    } catch (e: any) {
      setServerError(e?.message ?? 'Login failed. Try demo creds or sign up locally.');
    }
  };

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-md space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Login</h1>
        <p className="text-sm text-slate-600">Login via Fake Store API or via the local account you created in Signup.</p>
      </header>

      {serverError ? <Alert variant="error" title="Login error" description={serverError} /> : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="space-y-2">
          <label htmlFor="username" className="text-sm font-medium text-slate-700">Username</label>
          <Input id="username" autoComplete="username" {...register('username')} />
          {errors.username ? <p className="text-sm text-red-700" role="alert">{errors.username.message}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-slate-700">Password</label>
          <Input id="password" type="password" autoComplete="current-password" {...register('password')} />
          {errors.password ? <p className="text-sm text-red-700" role="alert">{errors.password.message}</p> : null}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-brand-800 py-3 text-base hover:bg-brand-900">
          {isSubmitting ? 'Logging in…' : 'Login'}
        </Button>
      </form>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
        <p className="font-bold">Demo creds (FakeStore)</p>
        <p className="mt-1">
          <code className="rounded bg-slate-100 px-1">mor_2314</code> / <code className="rounded bg-slate-100 px-1">83r5^_</code>
        </p>
        <p className="mt-3">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-semibold text-brand-800 underline underline-offset-2">Signup</Link>
        </p>
      </div>
    </motion.section>
  );
}
