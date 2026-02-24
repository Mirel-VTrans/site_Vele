"use client";

/**
 * LanguageContext
 *
 * Provides app-wide language state (EN / DE) and a translation lookup
 * function. Language preference is persisted to localStorage under the
 * key `"tv-language"` and restored on first mount.
 *
 * Exports:
 *   - `Language`          — union type "en" | "de"
 *   - `LanguageProvider`  — wraps the component tree; must be an ancestor
 *                           of any component calling `useLanguage()`
 *   - `useLanguage()`     — consumer hook; throws if used outside provider
 */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { translations, type TranslationKey } from "@/lib/translations";

/** Supported UI languages. */
export type Language = "en" | "de";

/**
 * Shape of the value provided by LanguageContext.
 *
 * @property language    - The currently active language code.
 * @property setLanguage - Switches the active language, persists to
 *                         localStorage, and updates `<html lang>`.
 * @property t           - Translation lookup function (see below).
 */
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

/** Internal context — undefined until LanguageProvider mounts. */
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

/**
 * LanguageProvider
 *
 * Initialises language state from localStorage on mount (defaults to "en").
 * Keeps `<html lang>` in sync whenever the language changes so screen
 * readers and search engines see the correct language tag.
 *
 * @param children - The component subtree that should have access to
 *                   language state and the `t()` helper.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  // Restore persisted language preference on first mount.
  useEffect(() => {
    const stored = localStorage.getItem("tv-language") as Language | null;
    if (stored && (stored === "en" || stored === "de")) {
      setLanguageState(stored);
    }
  }, []);

  /**
   * setLanguage
   *
   * Updates React state, writes the choice to localStorage, and sets
   * `document.documentElement.lang` so the HTML attribute stays correct.
   *
   * @param lang - The language to activate ("en" or "de").
   */
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("tv-language", lang);
    document.documentElement.lang = lang;
  }, []);

  // Keep <html lang> in sync on every language change (covers the initial
  // restored value as well as subsequent user-triggered switches).
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  /**
   * t — Translation lookup
   *
   * Lookup order:
   *   1. Active language dictionary  → return value if found
   *   2. English dictionary (fallback) → return value if found
   *   3. Return the raw key string so UI always shows something
   *
   * @param key - A strongly-typed translation key from TranslationKey.
   * @returns   The translated string, English fallback, or the key itself.
   */
  const t = useCallback(
    (key: TranslationKey): string => {
      const dict = translations[language];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const value = (dict as any)[key];
      // Use `!== undefined` instead of truthiness check so that intentional
      // empty strings (e.g. stats.stat3.suffix = "") are returned as-is
      // rather than falling through to the raw key as a last-resort fallback.
      if (value !== undefined) return value;
      // Fallback to English if the active-language dict is missing the key
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const fallback = (translations.en as any)[key];
      if (fallback !== undefined) return fallback;
      return key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * useLanguage
 *
 * Convenience hook for consuming LanguageContext. Must be called inside
 * a component that is a descendant of LanguageProvider.
 *
 * @throws Error if called outside of a LanguageProvider.
 * @returns `{ language, setLanguage, t }` from the nearest provider.
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
