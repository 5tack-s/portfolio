"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import en from "@/app/i18n/en.json";
import ptBR from "@/app/i18n/pt-BR.json";

export type Locale = "en" | "pt-BR";

const dictionaries = {
  en,
  "pt-BR": ptBR,
};

type LanguageContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof en;
};

const LanguageContext =
  createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const [locale, updateLocale] = useState(initialLocale);

  function setLocale(locale: Locale) {
    updateLocale(locale);
    document.documentElement.lang = locale;
    document.cookie =
      `locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  }

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, t: dictionaries[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("languageProvider is missing");
  }

  return context;
}