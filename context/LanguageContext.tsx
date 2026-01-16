"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

// Import translations
import enCommon from "@/locales/en/common.json";
import bnCommon from "@/locales/bn/common.json";

// Types
export type Locale = "en" | "bn";

type TranslationValue = string | { [key: string]: TranslationValue };
type Translations = { [key: string]: TranslationValue };

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  isRTL: boolean;
}

// Translations map
const translations: Record<Locale, Translations> = {
  en: enCommon,
  bn: bnCommon,
};

// Language names for display
export const languageNames: Record<Locale, string> = {
  en: "English",
  bn: "বাংলা",
};

// Create context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Storage key
const LOCALE_STORAGE_KEY = "shophub-locale";

// Provider component
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  // Load saved locale on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    if (savedLocale && (savedLocale === "en" || savedLocale === "bn")) {
      setLocaleState(savedLocale);
    }
    setMounted(true);
  }, []);

  // Set locale and save to storage
  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    
    // Update document lang attribute
    document.documentElement.lang = newLocale;
    
    // Update font for Bangla
    if (newLocale === "bn") {
      document.documentElement.style.setProperty("--font-family", "'Hind Siliguri', sans-serif");
    } else {
      document.documentElement.style.setProperty("--font-family", "'Inter', sans-serif");
    }
  }, []);

  // Translation function
  const t = useCallback((key: string, params?: Record<string, string | number>): string => {
    const keys = key.split(".");
    let value: TranslationValue = translations[locale];

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        // Fallback to English if key not found
        value = translations.en;
        for (const fallbackKey of keys) {
          if (value && typeof value === "object" && fallbackKey in value) {
            value = value[fallbackKey];
          } else {
            return key; // Return key if not found in fallback
          }
        }
        break;
      }
    }

    if (typeof value !== "string") {
      return key;
    }

    // Replace parameters like {{param}}
    if (params) {
      return value.replace(/\{\{(\w+)\}\}/g, (_, paramKey) => {
        return params[paramKey]?.toString() || `{{${paramKey}}}`;
      });
    }

    return value;
  }, [locale]);

  // RTL support (Bangla is LTR but keeping for future)
  const isRTL = false;

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <LanguageContext.Provider value={{ locale: "en", setLocale, t, isRTL: false }}>
        {children}
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook to use language context
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

// Hook for just translation function
export function useTranslation() {
  const { t, locale } = useLanguage();
  return { t, locale };
}

export default LanguageContext;