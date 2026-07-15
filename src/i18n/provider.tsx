import { useCallback, useMemo, useState } from "react";
import { I18nContext, type I18nContextValue } from "./context";
import { fr } from "./locales/fr";
import { en } from "./locales/en";
import { es } from "./locales/es";
import { pt } from "./locales/pt";
import { ru } from "./locales/ru";
import { zh } from "./locales/zh";
import { uk } from "./locales/uk";
import { ja } from "./locales/ja";
import type { Language, Translations } from "./types";

const LOCALE_MAP: Record<Language, Translations> = {
  fr,
  en,
  es,
  pt,
  ru,
  zh,
  uk,
  ja,
  de: en, // fallback
  ko: en, // fallback
  ar: en, // fallback
  it: en, // fallback
};

function readLangFromStorage(): Language {
  try {
    const raw = localStorage.getItem("jc-settings");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.lang && parsed.lang in LOCALE_MAP) {
        return parsed.lang as Language;
      }
    }
  } catch {
    // ignore
  }
  return "fr";
}

function writeLangToStorage(lang: Language) {
  try {
    const raw = localStorage.getItem("jc-settings");
    const current = raw ? JSON.parse(raw) : {};
    localStorage.setItem("jc-settings", JSON.stringify({ ...current, lang }));
  } catch {
    // ignore
  }
}

interface I18nProviderProps {
  children: React.ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [lang, setLangState] = useState<Language>(readLangFromStorage);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    writeLangToStorage(newLang);
  }, []);

  const t = useMemo(() => LOCALE_MAP[lang] || fr, [lang]);

  const value: I18nContextValue = useMemo(
    () => ({ lang, t, setLang }),
    [lang, t, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
