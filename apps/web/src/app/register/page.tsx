"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";

const REG_TEXT = {
  en: { title: "Create Workspace Account", subtitle: "Secured with Argon2id hashing and HttpOnly sessions.", first: "First Name", last: "Last Name", email: "Work Email", pass: "Password (min 8 chars)", btn: "Create Account", loading: "Creating account...", hasAcc: "Already have an account?", signIn: "Sign In" },
  uk: { title: "Створити акаунт", subtitle: "Захищено хешуванням Argon2id та HttpOnly сесіями.", first: "Ім'я", last: "Прізвище", email: "Робочий Email", pass: "Пароль (мін. 8 символів)", btn: "Створити акаунт", loading: "Створення...", hasAcc: "Вже маєте акаунт?", signIn: "Увійти" },
} as const;

export default function RegisterPage() {
  const { lang } = useLanguage();
  const t = REG_TEXT[lang];
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + "/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          firstName: String(form.get("firstName") || ""),
          lastName: String(form.get("lastName") || ""),
          email: String(form.get("email") || ""),
          password: String(form.get("password") || ""),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || json.message || "Registration failed");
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
          <div className="grid grid-cols-2 gap-3">
            <input name="firstName" required placeholder={t.first} className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
            <input name="lastName" required placeholder={t.last} className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          </div>
          <input name="email" type="email" required placeholder={t.email} className="w-full bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          <input name="password" type="password" required minLength={8} placeholder={t.pass} className="w-full bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          <button type="submit" disabled={loading} className="w-full py-2.5 rounded-md bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-50 text-white text-sm font-medium">
            {loading ? t.loading : t.btn}
          </button>
          {error && <p className="text-xs text-[#EF4444]">{error}</p>}
        </form>
        <p className="text-xs text-[#A1A1AA] text-center">
          {t.hasAcc} <Link href="/login" className="text-[#3B82F6] hover:underline">{t.signIn}</Link>
        </p>
      </div>
    </main>
  );
}
