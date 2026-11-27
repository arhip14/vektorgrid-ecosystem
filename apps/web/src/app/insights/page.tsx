"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../components/language-provider";

const INSIGHTS = {
  en: { title: "Engineering Insights & CMS", subtitle: "Published articles managed dynamically through the internal CMS / Knowledge Base.", openCms: "Open CMS →", empty: "No published articles yet. Publish an article in CMS / Wiki inside the workspace.", author: "Author:" },
  uk: { title: "Інженерний блог та CMS", subtitle: "Опубліковані статті, що динамічно керуються через внутрішню CMS / Базу знань.", openCms: "Відкрити CMS →", empty: "Опублікованих статей ще немає. Додайте статтю у вкладці CMS / Wiki.", author: "Автор:" },
} as const;

export default function InsightsPage() {
  const { lang } = useLanguage();
  const t = INSIGHTS[lang];
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + "/api/v1/public/articles")
      .then((r) => r.json())
      .then((j) => setArticles(j.data || []))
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
            <Link href="/client/dashboard" className="text-xs font-mono text-[#A1A1AA] hover:text-white">{t.openCms}</Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.length === 0 ? (
            <p className="text-sm text-[#A1A1AA] bg-[#101114] border border-[#26282E] p-6 rounded-lg md:col-span-2">{t.empty}</p>
          ) : (
            articles.map((a) => (
              <article key={a.id} className="bg-[#101114] border border-[#26282E] rounded-lg p-6 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#3B82F6]">{a.category}</span>
                  <span className="text-[#71717A]">{new Date(a.createdAt).toLocaleDateString()}</span>
                </div>
                <h2 className="text-xl font-semibold">{a.title}</h2>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{a.content}</p>
                <p className="text-xs text-[#71717A] pt-2 border-t border-[#26282E]">{t.author} {a.author}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
