
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import prs from "./locales/prs.json";
import ps from "./locales/ps.json";

export const supportedLanguages = ["en", "prs", "ps"] as const;

export type UILanguage = (typeof supportedLanguages)[number];

export function isUILanguage(value: string): value is UILanguage {
  return supportedLanguages.some((language) => language === value);
}

function updateDocumentLanguage(language: string) {
  const normalizedLanguage = isUILanguage(language)
    ? language
    : "en";

  document.documentElement.lang = normalizedLanguage;
  document.documentElement.dir =
    normalizedLanguage === "en" ? "ltr" : "rtl";
}

i18n.on("languageChanged", updateDocumentLanguage);

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      prs: { translation: prs },
      ps: { translation: ps },
    },

    supportedLngs: [...supportedLanguages],

    fallbackLng: "en",

    load: "languageOnly",

    detection: {
      order: ["localStorage"],
      lookupLocalStorage: "nevis-ui-language",
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  })
  .then(() => {
    updateDocumentLanguage(i18n.resolvedLanguage ?? "en");
  });

export default i18n;
