"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={`flex items-center gap-1.5 font-sans text-sm tracking-[0.04em] text-ink/70 ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`inline-flex min-h-11 items-center px-1 transition-colors duration-200 ${
          locale === "en" ? "text-ink" : "hover:text-ink"
        }`}
      >
        EN
      </button>
      <span aria-hidden="true" className="text-ink/30">
        /
      </span>
      <button
        type="button"
        onClick={() => setLocale("vi")}
        aria-pressed={locale === "vi"}
        className={`inline-flex min-h-11 items-center px-1 transition-colors duration-200 ${
          locale === "vi" ? "text-ink" : "hover:text-ink"
        }`}
      >
        VI
      </button>
    </div>
  );
}
