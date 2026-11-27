"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../components/language-provider";

const CONTENT = {
  en: {
    nav: { services: "Services", about: "About", careers: "Careers", insights: "Insights", signIn: "Sign In", workspace: "Workspace", startProject: "Start Project" },
    hero: {
      badge: "ENTERPRISE DIGITAL ECOSYSTEM · 20 INTEGRATED MODULES",
      title: "Engineering mission-critical software and unified business platforms.",
      subtitle: "VektorGrid Systems designs, builds, and operates full-stack enterprise ecosystems—connecting CRM, project delivery, QA, financial billing, HR, and knowledge management on a single PostgreSQL core.",
      ctaPrimary: "Request a Project →",
      ctaSecondary: "Open Enterprise Workspace",
      ctaRegister: "Create Account",
    },
    trust: [
      { label: "ARCHITECTURE", value: "NestJS Modular Monolith" },
      { label: "DATA INTEGRITY", value: "PostgreSQL + Prisma Decimal" },
      { label: "SECURITY", value: "Argon2id + HttpOnly Sessions" },
      { label: "NOTIFICATIONS", value: "Transactional SMTP (Mailpit)" },
    ],
    capabilities: {
      kicker: "CAPABILITIES",
      title: "Built for operational clarity.",
      link: "View all 6 engineering services →",
      items: [
        { code: "01", title: "Enterprise Software & ERP", desc: "Modular NestJS backends and PostgreSQL schemas engineered for strict relational integrity and long-term scale." },
        { code: "02", title: "SaaS & Web Platforms", desc: "Next.js 15 applications with server-side rendering, secure HttpOnly sessions, and real-time KPI dashboards." },
        { code: "03", title: "Financial & QA Engineering", desc: "Decimal-accurate billing without floating-point drift, full defect lifecycle tracking, and automated testing." },
      ],
    },
    ecosystem: {
      kicker: "LIVE PLATFORM",
      title: "One database. Zero fragmented tools.",
      subtitle: "Every public inquiry, published article, and open vacancy syncs in real time with the internal workspace.",
      modules: [
        "CRM & Sales Pipeline", "Project & Task Management", "QA & Bug Tracking", "Decimal Invoicing & Finance",
        "Employee Time Tracker", "HR & Live Careers", "Document Vault", "CMS & Knowledge Base",
        "Team Communication", "Global Search & Analytics",
      ],
    },
    footer: { tagline: "Enterprise Software Architecture & Digital Ecosystem.", request: "Request Project" },
  },
  uk: {
    nav: { services: "Послуги", about: "Про нас", careers: "Кар'єра", insights: "Блог / CMS", signIn: "Увійти", workspace: "Кабінет", startProject: "Замовити проєкт" },
    hero: {
      badge: "КОРПОРАТИВНА ЦИФРОВА ЕКОСИСТЕМА · 20 ІНТЕГРОВАНИХ МОДУЛІВ",
      title: "Розробка критичного ПЗ та єдиних бізнес-платформ.",
      subtitle: "VektorGrid Systems проєктує, розробляє та супроводжує full-stack enterprise-екосистеми — об'єднуючи CRM, управління проєктами, QA, фінансовий білінг, HR і базу знань на єдиному ядрі PostgreSQL.",
      ctaPrimary: "Замовити проєкт →",
      ctaSecondary: "Відкрити робочий простір",
      ctaRegister: "Створити акаунт",
    },
    trust: [
      { label: "АРХІТЕКТУРА", value: "NestJS Modular Monolith" },
      { label: "ЦІЛІСНІСТЬ ДАНИХ", value: "PostgreSQL + Prisma Decimal" },
      { label: "БЕЗПЕКА", value: "Argon2id + HttpOnly сесії" },
      { label: "СПОВІЩЕННЯ", value: "Транзакційний SMTP (Mailpit)" },
    ],
    capabilities: {
      kicker: "НАПРЯМИ РОЗРОБКИ",
      title: "Створено для операційної прозорості.",
      link: "Переглянути всі 6 інженерних послуг →",
      items: [
        { code: "01", title: "Корпоративне ПЗ та ERP", desc: "Модульні бекенди на NestJS та реляційні схеми PostgreSQL, спроєктовані для високої надійності й масштабування." },
        { code: "02", title: "SaaS та веб-платформи", desc: "Застосунки на Next.js 15 із серверним рендерингом, захищеними HttpOnly сесіями та KPI-дашбордами в реальному часі." },
        { code: "03", title: "Фінансові системи та QA", desc: "Точний білінг через Decimal без похибок округлення, повний життєвий цикл дефектів та автоматизоване тестування." },
      ],
    },
    ecosystem: {
      kicker: "ЖИВА ПЛАТФОРМА",
      title: "Одна база даних. Жодних розрізнених інструментів.",
      subtitle: "Кожна заявка з сайту, опублікована стаття та відкрита вакансія синхронізуються в реальному часі з внутрішньою системою.",
      modules: [
        "CRM та воронка продажів", "Проєкти та завдання", "QA та баг-трекінг", "Фінанси та інвойси (Decimal)",
        "Трекер робочого часу", "HR та живі вакансії", "Сховище документів", "CMS та база знань",
        "Внутрішній чат команди", "Глобальний пошук та аналітика",
      ],
    },
    footer: { tagline: "Корпоративна архітектура ПЗ та цифрова екосистема.", request: "Замовити проєкт" },
  },
} as const;

export default function HomePage() {
  const { lang } = useLanguage();
  const t = CONTENT[lang];

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F5F5F7] flex flex-col">
      <header className="sticky top-0 z-50 border-b border-[#26282E] bg-[#08090B]/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#2563EB]" />
            <span className="font-mono text-sm font-semibold tracking-wider">VEKTORGRID</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-[#A1A1AA]">
            <Link href="/services" className="hover:text-white transition-colors">{t.nav.services}</Link>
            <Link href="/about" className="hover:text-white transition-colors">{t.nav.about}</Link>
            <Link href="/careers" className="hover:text-white transition-colors">{t.nav.careers}</Link>
            <Link href="/insights" className="hover:text-white transition-colors">{t.nav.insights}</Link>
          </nav>
          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />
            <Link href="/login" className="hidden sm:inline text-xs font-medium text-[#A1A1AA] hover:text-white px-2.5 py-2">{t.nav.signIn}</Link>
            <Link href="/client/dashboard" className="text-xs font-medium border border-[#26282E] bg-[#101114] hover:border-[#3B82F6] px-3 py-2 rounded-md">{t.nav.workspace}</Link>
            <Link href="/request-project" className="text-xs font-medium bg-[#2563EB] hover:bg-[#3B82F6] text-white px-3 py-2 rounded-md">{t.nav.startProject}</Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#26282E] bg-[#101114] text-xs font-mono text-[#A1A1AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
              {t.hero.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08]">{t.hero.title}</h1>
            <p className="text-base md:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">{t.hero.subtitle}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/request-project" className="px-6 py-3 rounded-md bg-[#2563EB] hover:bg-[#3B82F6] text-sm font-medium text-white">{t.hero.ctaPrimary}</Link>
              <Link href="/client/dashboard" className="px-6 py-3 rounded-md border border-[#26282E] bg-[#101114] hover:border-[#3B82F6] text-sm font-medium">{t.hero.ctaSecondary}</Link>
              <Link href="/register" className="px-4 py-3 text-sm text-[#A1A1AA] hover:text-white">{t.hero.ctaRegister}</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-[#26282E]">
            {t.trust.map((item) => (
              <div key={item.label}>
                <p className="font-mono text-xs text-[#71717A]">{item.label}</p>
                <p className="text-sm font-medium mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[#26282E] bg-[#101114]/50">
          <div className="max-w-6xl mx-auto px-6 py-16 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#3B82F6]">{t.capabilities.kicker}</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-2">{t.capabilities.title}</h2>
              </div>
              <Link href="/services" className="text-sm text-[#A1A1AA] hover:text-white">{t.capabilities.link}</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.capabilities.items.map((item) => (
                <div key={item.code} className="bg-[#101114] border border-[#26282E] rounded-lg p-6 space-y-3">
                  <span className="font-mono text-xs text-[#71717A]">{item.code}</span>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#26282E]">
          <div className="max-w-6xl mx-auto px-6 py-16 space-y-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#22C55E]">{t.ecosystem.kicker}</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-2">{t.ecosystem.title}</h2>
              <p className="text-sm text-[#A1A1AA] mt-2">{t.ecosystem.subtitle}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {t.ecosystem.modules.map((mod) => (
                <div key={mod} className="bg-[#101114] border border-[#26282E] rounded-md px-4 py-3 text-xs font-medium">{mod}</div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#26282E] bg-[#101114]">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-6 text-xs text-[#71717A]">
          <div className="space-y-1">
            <p className="font-mono text-sm text-[#F5F5F7]">VEKTORGRID SYSTEMS</p>
            <p>{t.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-6 text-[#A1A1AA]">
            <Link href="/services" className="hover:text-white">{t.nav.services}</Link>
            <Link href="/about" className="hover:text-white">{t.nav.about}</Link>
            <Link href="/careers" className="hover:text-white">{t.nav.careers}</Link>
            <Link href="/insights" className="hover:text-white">{t.nav.insights}</Link>
            <Link href="/request-project" className="hover:text-white">{t.footer.request}</Link>
            <a href={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/v1/public/openapi`} target="_blank" rel="noreferrer" className="hover:text-white font-mono">OpenAPI</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
