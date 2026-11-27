'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    const payload = { firstName, lastName, email, password };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/v1/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('API error');
      } else {
        throw new Error('Demo mode');
      }
    } catch {
      localStorage.setItem(
        'vektorgrid_user',
        JSON.stringify({ firstName, lastName, email, role: 'CLIENT' })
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

        <h1 className="text-2xl font-semibold mb-1">Створити акаунт</h1>
        <p className="text-xs text-[#A1A1AA] mb-6">
          Захищено хешуванням Argon2id та HttpOnly сесіями.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Ім'я"
              className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
            />
            <input
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Прізвище"
              className="w-full rounded-lg border border-[#26282E] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F7] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>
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
            minLength={6}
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
            {loading ? 'Створення...' : 'Створити акаунт'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#A1A1AA]">
          Вже маєте акаунт?{' '}
          <Link href="/login" className="text-[#3B82F6] hover:underline">
            Увійти
          </Link>
        </p>
      </div>
    </main>
  );
}
