"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";

const ABOUT = {
  en: {
    title: "About VektorGrid Systems",
    intro: "VektorGrid Systems is an international software engineering company focused on high-reliability enterprise platforms, financial accuracy, and modular full-stack architectures.",
    missionTitle: "MISSION",
    missionText: "Eliminate operational fragmentation by building unified, auditable, and scalable digital ecosystems for modern enterprises.",
    archTitle: "ARCHITECTURE PRINCIPLES",
    archText: "Modular Monolith (NestJS), strict relational integrity (PostgreSQL + Prisma), Decimal financial math, and Security by Design (Argon2id + HttpOnly sessions).",
    links: { services: "Services", careers: "Careers", insights: "Insights", start: "Start a Project →" },
  },
  uk: {
    title: "Про VektorGrid Systems",
    intro: "VektorGrid Systems — міжнародна інженерна компанія, що спеціалізується на високонадійних корпоративних платформах, фінансовій точності та модульних full-stack архітектурах.",
    missionTitle: "МІСІЯ",
    missionText: "Усунути операційну фрагментацію шляхом створення єдиних, прозорих і масштабованих цифрових екосистем для сучасного бізнесу.",
    archTitle: "АРХІТЕКТУРНІ ПРИНЦИПИ",
    archText: "Modular Monolith (NestJS), сувора реляційна цілісність (PostgreSQL + Prisma), фінансова математика через Decimal та Security by Design (Argon2id + HttpOnly сесії).",
    links: { services: "Послуги", careers: "Кар'єра", insights: "Блог / CMS", start: "Замовити проєкт →" },
  },
} as const;

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = ABOUT[lang];

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] px-6 py-16">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="border-b border-[#26282E] pb-8 flex justify-between items-start gap-4">
          <div>
            <Link href="/" className="text-xs font-mono text-[#2563EB] hover:underline">← VEKTORGRID SYSTEMS</Link>
            <h1 className="text-4xl font-semibold mt-3">{t.title}</h1>
            <p className="text-base text-[#A1A1AA] mt-3 leading-relaxed">{t.intro}</p>
          </div>
          <LanguageSwitcher />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#101114] border border-[#26282E] rounded-lg p-6 space-y-2">
            <h2 className="text-sm font-mono text-[#3B82F6]">{t.missionTitle}</h2>
            <p className="text-sm text-[#A1A1AA]">{t.missionText}</p>
          </div>
          <div className="bg-[#101114] border border-[#26282E] rounded-lg p-6 space-y-2">
            <h2 className="text-sm font-mono text-[#22C55E]">{t.archTitle}</h2>
            <p className="text-sm text-[#A1A1AA]">{t.archText}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-4">
          <Link href="/services" className="px-4 py-2 rounded-md bg-[#101114] border border-[#26282E] text-sm hover:border-[#3B82F6]">{t.links.services}</Link>
          <Link href="/careers" className="px-4 py-2 rounded-md bg-[#101114] border border-[#26282E] text-sm hover:border-[#3B82F6]">{t.links.careers}</Link>
          <Link href="/insights" className="px-4 py-2 rounded-md bg-[#101114] border border-[#26282E] text-sm hover:border-[#3B82F6]">{t.links.insights}</Link>
          <Link href="/request-project" className="px-4 py-2 rounded-md bg-[#2563EB] text-sm font-medium">{t.links.start}</Link>
        </div>
      </div>
    </main>
  );
}
