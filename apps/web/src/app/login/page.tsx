"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";

const LOGIN_TEXT = {
  en: { title: "Sign In to Workspace", subtitle: "Secured with Argon2id and HttpOnly session cookies.", email: "Work Email", pass: "Password", btn: "Sign In", loading: "Signing in...", noAcc: "Don't have an account?", reg: "Create Account" },
  uk: { title: "Вхід у робочий простір", subtitle: "Захищено Argon2id та HttpOnly сесійними cookies.", email: "Робочий Email", pass: "Пароль", btn: "Увійти", loading: "Вхід...", noAcc: "Немає акаунту?", reg: "Створити акаунт" },
} as const;

export default function LoginPage() {
  const { lang } = useLanguage();
  const t = LOGIN_TEXT[lang];
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + "/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: String(form.get("email") || ""), password: String(form.get("password") || "") }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || json.message || "Invalid credentials");
      router.push("/client/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] flex items-center justify-center px-6">
      <div className="w-full max-w-md space-y-6 bg-[#101114] border border-[#26282E] p-8 rounded-lg">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xs font-mono text-[#2563EB] hover:underline">← VEKTORGRID</Link>
          <LanguageSwitcher />
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{t.title}</h1>
          <p className="text-xs text-[#A1A1AA] mt-1">{t.subtitle}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="email" type="email" required placeholder={t.email} className="w-full bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          <input name="password" type="password" required placeholder={t.pass} className="w-full bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          <button type="submit" disabled={loading} className="w-full py-2.5 rounded-md bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-50 text-white text-sm font-medium">
            {loading ? t.loading : t.btn}
          </button>
          {error && <p className="text-xs text-[#EF4444]">{error}</p>}
        </form>
        <p className="text-xs text-[#A1A1AA] text-center">
          {t.noAcc} <Link href="/register" className="text-[#3B82F6] hover:underline">{t.reg}</Link>
        </p>
      </div>
    </main>
  );
}
