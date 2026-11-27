"use client";

import { useState } from "react";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";

const REQ_TEXT = {
  en: { back: "← Back to Home", portal: "Open Portal →", title: "Request a Project", subtitle: "Submit your project scope. The request is validated and saved directly into the CRM database.", name: "Your Name", email: "Work Email", industry: "Industry (e.g. EnergyTech)", budget: "Budget (USD)", desc: "Project description (min 10 chars)...", btn: "Submit Project Request", loading: "Submitting...", success: "Request registered in CRM! Reference ID:" },
  uk: { back: "← На головну", portal: "Відкрити кабінет →", title: "Замовити проєкт", subtitle: "Опишіть ваш проєкт. Заявка проходить валідацію та зберігається напряму в CRM-базу.", name: "Ваше ім'я", email: "Робочий Email", industry: "Галузь (напр. EnergyTech)", budget: "Бюджет (USD)", desc: "Опис проєкту (мін. 10 символів)...", btn: "Надіслати заявку", loading: "Надсилання...", success: "Заявку зареєстровано в CRM! Номер:" },
} as const;

export default function RequestProjectPage() {
  const { lang } = useLanguage();
  const t = REQ_TEXT[lang];
  const [status, setStatus] = useState<{ ok?: string; err?: string }>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({});
    setLoading(true);
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    try {
      const res = await fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + "/api/v1/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName: String(form.get("contactName") || ""),
          contactEmail: String(form.get("contactEmail") || ""),
          projectType: String(form.get("projectType") || "Custom Software"),
          industry: String(form.get("industry") || ""),
          estimatedBudget: Number(form.get("estimatedBudget") || 0) || undefined,
          description: String(form.get("description") || ""),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || json.message || "Validation failed");
      formEl.reset();
      setStatus({ ok: `${t.success} ${json.data?.id || ""}` });
    } catch (err) {
      setStatus({ err: err instanceof Error ? err.message : "Network error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] px-6 py-16">
      <div className="max-w-xl mx-auto space-y-8">
        <div className="flex justify-between items-center text-xs font-mono">
          <Link href="/" className="text-[#A1A1AA] hover:text-white">{t.back}</Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/client/dashboard" className="text-[#3B82F6] hover:underline">{t.portal}</Link>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-semibold">{t.title}</h1>
          <p className="text-sm text-[#A1A1AA] mt-2">{t.subtitle}</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-[#101114] border border-[#26282E] rounded-lg p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="contactName" required placeholder={t.name} className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
            <input name="contactEmail" type="email" required placeholder={t.email} className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select name="projectType" defaultValue="Custom Software" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm">
              <option value="Custom Software">Custom Software</option>
              <option value="SaaS Platform">SaaS Platform</option>
              <option value="Enterprise ERP">Enterprise ERP</option>
              <option value="AI & Automation">AI & Automation</option>
            </select>
            <input name="industry" placeholder={t.industry} className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
            <input name="estimatedBudget" type="number" placeholder={t.budget} className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          </div>
          <textarea name="description" required minLength={10} rows={4} placeholder={t.desc} className="w-full bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
          <button type="submit" disabled={loading} className="w-full py-2.5 rounded-md bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-50 text-sm font-medium text-white">
            {loading ? t.loading : t.btn}
          </button>
          {status.ok && <p className="text-xs text-[#22C55E]">{status.ok}</p>}
          {status.err && <p className="text-xs text-[#EF4444]">{status.err}</p>}
        </form>
      </div>
    </main>
  );
}
