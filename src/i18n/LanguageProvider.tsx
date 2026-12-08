"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import type { Dictionary, Locale } from "@/i18n/types";
import { en } from "@/i18n/en";
import { vi } from "@/i18n/vi";

const dictionaries: Record<Locale, Dictionary> = { en, vi };

const STORAGE_KEY = "rulermaker-locale";

const listeners = new Set<() => void>();
let cachedLocale: Locale | null = null;

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): Locale {
  if (cachedLocale === null) {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage blocked (private mode / disabled cookies) — fall through.
    }
    if (stored === "vi" || stored === "en") {
      cachedLocale = stored;
    } else {
      // First visit: follow the browser language so Vietnamese visitors land on VI.
      cachedLocale = navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
    }
  }
  return cachedLocale;
}

function getServerSnapshot(): Locale {
  return "en";
}

function setStoredLocale(next: Locale) {
  cachedLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage blocked — the choice still applies for this page view.
  }
  listeners.forEach((listener) => listener());
}

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, setLocale: setStoredLocale, t: dictionaries[locale] }),
    [locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
