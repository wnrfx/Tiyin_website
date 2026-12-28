import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { legalPage } from "@/lib/route";
import { keepPlace } from "@/lib/scroll";
import { en, type Copy } from "@/locales/en";
import { ru } from "@/locales/ru";
import { uz } from "@/locales/uz";

export const languages = [
  { id: "uz", short: "UZ", name: "Özbekça" },
  { id: "ru", short: "RU", name: "Русский" },
  { id: "en", short: "EN", name: "English" },
] as const;

export type Lang = (typeof languages)[number]["id"];

const copies: Record<Lang, Copy> = { en, ru, uz };
const KEY = "tiyin-language";

const known = (value: string | null | undefined): Lang | undefined =>
  languages.find((l) => l.id === value?.slice(0, 2).toLowerCase())?.id;

/** An earlier choice wins, then the browser's languages, then English. */
function firstLanguage(): Lang {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // Storage can be blocked. The choice then lasts for this visit only.
  }
  return known(saved) ?? navigator.languages.map(known).find(Boolean) ?? "en";
}

type LanguageState = { lang: Lang; setLang: (next: Lang) => void; t: Copy };

const LanguageContext = createContext<LanguageState | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(firstLanguage);
  const t = copies[lang];

  const setLang = useCallback((next: Lang) => {
    keepPlace(() => setLangState(next));
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // See firstLanguage.
    }
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    const { title, description } = legalPage ? t.legal.pages[legalPage] : t.meta;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [lang, t]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  if (!language) throw new Error("useLanguage must be used inside LanguageProvider");
  return language;
}

export const useCopy = () => useLanguage().t;
