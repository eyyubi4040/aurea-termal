import React, { createContext, useContext, useState, useEffect } from "react";
import {
  type Language,
  UI_TEXT,
  formatLocalizedPrice,
  getLocalizedSuites,
  getLocalizedBoardPlans,
  getLocalizedAddOns,
  getLocalizedMinerals,
  getLocalizedDirectPerks,
  getLocalizedReviews,
  getLocalizedFaqs,
  getLocalizedSpaRituals,
  getLocalizedDiningVenues,
} from "../data/translations";

const LANG_STORAGE_KEY = "aurea_termal_lang_v1";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof UI_TEXT)[Language];
  formatPrice: (amountTRY: number) => string;
  suites: ReturnType<typeof getLocalizedSuites>;
  boardPlans: ReturnType<typeof getLocalizedBoardPlans>;
  addOns: ReturnType<typeof getLocalizedAddOns>;
  minerals: ReturnType<typeof getLocalizedMinerals>;
  directPerks: ReturnType<typeof getLocalizedDirectPerks>;
  reviews: ReturnType<typeof getLocalizedReviews>;
  faqs: ReturnType<typeof getLocalizedFaqs>;
  spaRituals: ReturnType<typeof getLocalizedSpaRituals>;
  diningVenues: ReturnType<typeof getLocalizedDiningVenues>;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      if (saved === "tr" || saved === "en" || saved === "de") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "tr";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_TEXT[lang].metaTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: UI_TEXT[lang],
        formatPrice: (amountTRY: number) => formatLocalizedPrice(amountTRY, lang),
        suites: getLocalizedSuites(lang),
        boardPlans: getLocalizedBoardPlans(lang),
        addOns: getLocalizedAddOns(lang),
        minerals: getLocalizedMinerals(lang),
        directPerks: getLocalizedDirectPerks(lang),
        reviews: getLocalizedReviews(lang),
        faqs: getLocalizedFaqs(lang),
        spaRituals: getLocalizedSpaRituals(lang),
        diningVenues: getLocalizedDiningVenues(lang),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
