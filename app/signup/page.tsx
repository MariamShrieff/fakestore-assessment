'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '@/store/auth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import Link from 'next/link';
import { motion } from 'framer-motion';

const schema = z
  .object({
    username: z.string().min(3, 'Min 3 characters'),
    password: z.string().min(4, 'Min 4 characters'),
    confirmPassword: z.string().min(4, 'Confirm your password'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

type FormValues = z.infer<typeof schema>;

export default function SignupPage() {
  const router = useRouter();
  const auth = useAuthStore();
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setMsg(null);
    const res = auth.signupLocal({ username: values.username, password: values.password });
    if (!res.ok) {
      setMsg({ type: 'error', text: res.message ?? 'Signup failed.' });
      return;
    }
    setMsg({ type: 'success', text: 'Account created locally. Redirecting to login…' });
    setTimeout(() => router.push('/login'), 700);
  };

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-md space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Signup</h1>
        <p className="text-sm text-slate-600">Fake Store API doesn&apos;t provide signup, so this stores a local account for the assessment flow.</p>
      </header>

      {msg ? <Alert variant={msg.type} title={msg.text} /> : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="space-y-2">
          <label htmlFor="username" className="text-sm font-medium text-slate-700">Username</label>
          <Input id="username" autoComplete="username" {...register('username')} />
          {errors.username ? <p className="text-sm text-red-700" role="alert">{errors.username.message}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-slate-700">Password</label>
          <Input id="password" type="password" autoComplete="new-password" {...register('password')} />
          {errors.password ? <p className="text-sm text-red-700" role="alert">{errors.password.message}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700">Confirm Password</label>
          <Input id="confirmPassword" type="password" autoComplete="new-password" {...register('confirmPassword')} />
          {errors.confirmPassword ? <p className="text-sm text-red-700" role="alert">{errors.confirmPassword.message}</p> : null}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-brand-800 py-3 text-base hover:bg-brand-900">
          {isSubmitting ? 'Creating…' : 'Create account'}
        </Button>
      </form>

      <p className="text-sm text-slate-700">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-brand-800 underline underline-offset-2">Login</Link>
      </p>
    </motion.section>
  );
}
