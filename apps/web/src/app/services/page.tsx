"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";

const SERVICES = {
  en: {
    back: "← VEKTORGRID SYSTEMS",
    title: "Engineering Services",
    subtitle: "End-to-end software architecture, full-stack delivery, and quality engineering for technology-driven enterprises.",
    cta: "Request a Project →",
    inquire: "Inquire →",
    items: [
      { title: "Enterprise Software & ERP", stack: "NestJS · PostgreSQL · Prisma · Redis", desc: "Modular monoliths and distributed backends built for financial integrity, auditability, and long-term maintainability.", model: "Dedicated Team / T&M" },
      { title: "SaaS & Web Platforms", stack: "Next.js 15 · React · TypeScript · Tailwind", desc: "High-performance multi-tenant web applications with SSR, role-based access control, and real-time operational dashboards.", model: "Fixed Scope / Milestones" },
      { title: "AI & Business Automation", stack: "Python · LLMs · Node.js · Pipelines", desc: "Automated document processing, CRM workflow orchestration, and internal copilots with strict permission boundaries.", model: "Discovery + Iterative" },
      { title: "Cloud, DevOps & Security", stack: "Docker · CI/CD · AWS · OWASP ASVS", desc: "Containerized environments, automated testing pipelines, Argon2id/session hardening, and observability.", model: "Retainer / Audit" },
      { title: "Quality Assurance & Testing", stack: "Vitest · Playwright · Supertest · k6", desc: "End-to-end test automation, defect lifecycle management, and requirements traceability for mission-critical releases.", model: "Embedded QA Engineer" },
      { title: "UI/UX Design Systems", stack: "Figma · Swiss Grid · WCAG 2.2 AA", desc: "Accessible, functional enterprise interfaces engineered for daily operational speed rather than decorative clutter.", model: "Design Sprint" },
    ],
  },
  uk: {
    back: "← VEKTORGRID SYSTEMS",
    title: "Інженерні послуги",
    subtitle: "Повний цикл архітектури ПЗ, full-stack розробки та забезпечення якості для технологічних компаній.",
    cta: "Замовити проєкт →",
    inquire: "Обговорити →",
    items: [
      { title: "Корпоративне ПЗ та ERP", stack: "NestJS · PostgreSQL · Prisma · Redis", desc: "Модульні моноліти та високонавантажені бекенди з акцентом на фінансову точність, аудит і масштабування.", model: "Виділена команда / T&M" },
      { title: "SaaS та веб-платформи", stack: "Next.js 15 · React · TypeScript · Tailwind", desc: "Швидкі веб-застосунки з SSR, рольовим доступом та операційними дашбордами в реальному часі.", model: "Фіксований обсяг" },
      { title: "AI та автоматизація бізнесу", stack: "Python · LLMs · Node.js · Pipelines", desc: "Автоматизація документообігу, CRM-процесів і внутрішніх асистентів із суворим контролем прав доступу.", model: "Discovery + Ітерації" },
      { title: "Cloud, DevOps та безпека", stack: "Docker · CI/CD · AWS · OWASP ASVS", desc: "Контейнеризація, автоматизовані пайплайни тестування, захист сесій Argon2id та моніторинг.", model: "Супровід / Аудит" },
      { title: "QA та автоматизація тестів", stack: "Vitest · Playwright · Supertest · k6", desc: "E2E-тестування, управління життєвим циклом дефектів і матриця трасування вимог для критичних релізів.", model: "Виділений QA-інженер" },
      { title: "UI/UX дизайн-системи", stack: "Figma · Swiss Grid · WCAG 2.2 AA", desc: "Доступні, функціональні enterprise-інтерфейси, створені для щоденної швидкості роботи.", model: "Дизайн-спринт" },
    ],
  },
} as const;

export default function ServicesPage() {
  const { lang } = useLanguage();
  const t = SERVICES[lang];

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] px-6 py-16">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#26282E] pb-8">
          <div>
            <Link href="/" className="text-xs font-mono text-[#2563EB] hover:underline">{t.back}</Link>
            <h1 className="text-4xl font-semibold mt-3 tracking-tight">{t.title}</h1>
            <p className="text-sm text-[#A1A1AA] mt-2 max-w-2xl">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/request-project" className="px-5 py-2.5 rounded-md bg-[#2563EB] hover:bg-[#3B82F6] text-sm font-medium">{t.cta}</Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.items.map((s) => (
            <div key={s.title} className="bg-[#101114] border border-[#26282E] rounded-lg p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <p className="text-[11px] font-mono text-[#3B82F6]">{s.stack}</p>
                <h2 className="text-lg font-semibold">{s.title}</h2>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{s.desc}</p>
              </div>
              <div className="pt-4 border-t border-[#26282E] flex items-center justify-between text-xs">
                <span className="text-[#71717A]">{s.model}</span>
                <Link href="/request-project" className="text-[#F5F5F7] hover:text-[#3B82F6] font-medium">{t.inquire}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
