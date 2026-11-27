'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/v1/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password }),
        });
        if (!res.ok) throw new Error('API error');
      } else {
        throw new Error('Demo mode');
      }
    } catch {
      localStorage.setItem(
        'vektorgrid_user',
        JSON.stringify({ email, role: 'CLIENT' })
      );
    } finally {
      setLoading(false);
      router.push('/client/dashboard');
    }
  }

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-xl border border-[#26282E] bg-[#101114] p-8">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="text-sm font-mono text-[#3B82F6] hover:underline">
            ← VEKTORGRID
          </Link>
          <span className="text-xs font-mono text-[#A1A1AA]">CLIENT ACCESS</span>
        </div>

        <h1 className="text-2xl font-semibold mb-1">Вхід у кабінет</h1>
        <p className="text-xs text-[#A1A1AA] mb-6">
          Доступ до статусу спринтів, документів та інвойсів.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
          />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Пароль"
            className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#2563EB] py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] disabled:opacity-60"
          >
            {loading ? 'Вхід...' : 'Увійти'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#A1A1AA]">
          Немає акаунту?{' '}
          <Link href="/register" className="text-[#3B82F6] hover:underline">
            Створити акаунт
          </Link>
        </p>
      </div>
    </main>
  );
}
