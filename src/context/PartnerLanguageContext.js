"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_PARTNER_LANGUAGE,
  PARTNER_LANG_STORAGE_KEY,
  isValidPartnerLanguage,
  partnerTranslations,
} from "@/data/partnerTranslations";

const PartnerLanguageContext = createContext({
  language: DEFAULT_PARTNER_LANGUAGE,
  setLanguage: () => {},
  t: partnerTranslations[DEFAULT_PARTNER_LANGUAGE],
  isIndic: false,
});

export function PartnerLanguageProvider({ children }) {
  const [language, setLanguageState] = useState(DEFAULT_PARTNER_LANGUAGE);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("lang");
      if (isValidPartnerLanguage(fromUrl)) {
        setLanguageState(fromUrl);
        window.localStorage.setItem(PARTNER_LANG_STORAGE_KEY, fromUrl);
        return;
      }
      const saved = window.localStorage.getItem(PARTNER_LANG_STORAGE_KEY);
      if (isValidPartnerLanguage(saved)) {
        setLanguageState(saved);
      }
    } catch {
      // Ignore storage/URL access errors in restricted browsers.
    }
  }, []);

  useEffect(() => {
    const previousLang = document.documentElement.lang;
    document.documentElement.lang = language;
    return () => {
      document.documentElement.lang = previousLang || "en";
    };
  }, [language]);

  const setLanguage = useCallback((nextLang) => {
    if (!isValidPartnerLanguage(nextLang)) return;
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(PARTNER_LANG_STORAGE_KEY, nextLang);
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", nextLang);
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore storage/history access errors.
    }
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: partnerTranslations[language] || partnerTranslations.en,
      isIndic: language === "hi" || language === "mr",
    }),
    [language, setLanguage]
  );

  return (
    <PartnerLanguageContext.Provider value={value}>
      {children}
    </PartnerLanguageContext.Provider>
  );
}

export function usePartnerLanguage() {
  return useContext(PartnerLanguageContext);
}
