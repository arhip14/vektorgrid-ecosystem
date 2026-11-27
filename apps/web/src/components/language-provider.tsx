"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "uk";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("vg_lang");
    if (saved === "uk" || saved === "en") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  function setLang(next: Lang) {
    setLangState(next);
    window.localStorage.setItem("vg_lang", next);
    document.documentElement.lang = next;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center rounded-md border border-[#26282E] bg-[#101114] p-0.5 text-[11px] font-mono">
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2 py-1 rounded ${lang === "en" ? "bg-[#2563EB] text-white" : "text-[#A1A1AA] hover:text-white"}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("uk")}
        className={`px-2 py-1 rounded ${lang === "uk" ? "bg-[#2563EB] text-white" : "text-[#A1A1AA] hover:text-white"}`}
      >
        UA
      </button>
    </div>
  );
}
