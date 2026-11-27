"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";

const CAREERS = {
  en: { title: "Open Positions", subtitle: "Live vacancies synced directly from the VektorGrid HR module.", manage: "Manage in HR Portal →", empty: "No open vacancies right now. Publish one in HR & Careers inside the workspace.", apply: "Apply Now →" },
  uk: { title: "Відкриті вакансії", subtitle: "Актуальні позиції, що синхронізуються напряму з HR-модуля VektorGrid.", manage: "Керувати в HR-порталі →", empty: "Наразі відкритих вакансій немає. Опублікуйте вакансію у вкладці HR & Careers.", apply: "Відгукнутися →" },
} as const;

export default function CareersPage() {
  const { lang } = useLanguage();
  const t = CAREERS[lang];
  const [vacancies, setVacancies] = useState<any[]>([]);

  useEffect(() => {
    fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + "/api/v1/public/vacancies")
      .then((r) => r.json())
      .then((j) => setVacancies(j.data || []))
      .catch(() => {});
  }, []);

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] px-6 py-16">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="border-b border-[#26282E] pb-6 flex flex-col md:flex-row justify-between md:items-end gap-4">
          <div>
            <Link href="/" className="text-xs font-mono text-[#2563EB] hover:underline">← VEKTORGRID SYSTEMS</Link>
            <h1 className="text-4xl font-semibold mt-3">{t.title}</h1>
            <p className="text-sm text-[#A1A1AA] mt-2">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/client/dashboard" className="text-xs font-mono text-[#A1A1AA] hover:text-white">{t.manage}</Link>
          </div>
        </div>
        <div className="space-y-4">
          {vacancies.length === 0 ? (
            <p className="text-sm text-[#A1A1AA] bg-[#101114] border border-[#26282E] p-6 rounded-lg">{t.empty}</p>
          ) : (
            vacancies.map((v) => (
              <div key={v.id} className="bg-[#101114] border border-[#26282E] rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#3B82F6]">{v.department} · {v.location}</span>
                  <h2 className="text-lg font-semibold mt-1">{v.title}</h2>
                  {v.salaryRange && <p className="text-xs font-mono text-[#22C55E] mt-1">{v.salaryRange}</p>}
                </div>
                <Link href="/request-project" className="px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#3B82F6] text-xs font-medium w-fit">{t.apply}</Link>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
