"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/types/domain";
import {
  dateLabel,
  formatPrice,
  itemCountLabel,
  partyLabel,
  timeLabel,
  translate,
  type I18nKey,
} from "@/lib/i18n";
import { readLang, writeLang } from "@/lib/storage";
import { useDemoSettings } from "@/context/DemoSettingsContext";

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (key: I18nKey) => string;
  price: (value: number | string) => string;
  party: (n: number | string) => string;
  itemCount: (count: number) => string;
  time: (value: string) => string;
  date: (value: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const { settings } = useDemoSettings();

  useEffect(() => {
    const stored = readLang();
    setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    const resolved: Lang = next === "en" ? "en" : "ar";
    setLangState(resolved);
    writeLang(resolved);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "ar" ? "en" : "ar");
  }, [lang, setLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: (key) => settings.translations?.[lang]?.[key] || translate(lang, key),
      price: (val) => formatPrice(val, lang),
      party: (n) => partyLabel(n, lang),
      itemCount: (count) => itemCountLabel(count, lang),
      time: (val) => timeLabel(val, lang),
      date: (val) => dateLabel(val, lang),
    }),
    [lang, setLang, toggleLang, settings.translations]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
