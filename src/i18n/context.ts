import { createContext, useContext } from "react";
import type { Language, Translations } from "./types";

export interface I18nContextValue {
  lang: Language;
  t: Translations;
  setLang: (lang: Language) => void;
}

export const I18nContext = createContext<I18nContextValue>({
  lang: "fr",
  t: {} as Translations,
  setLang: () => {},
});

export function useI18n() {
  return useContext(I18nContext);
}

/** Shorthand: use t("key") to get the translated string */
export function useTranslations() {
  const { t } = useContext(I18nContext);
  return t;
}
