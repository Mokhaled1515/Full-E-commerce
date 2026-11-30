
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import ar from "./locales/ar.json";

const savedLanguage = localStorage.getItem("noury-language") || "en";

const updateDocumentLanguage = (language) => {
  const isArabic = language === "ar";

  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },

    lng: savedLanguage,
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  });

i18n.on("languageChanged", (language) => {
  localStorage.setItem("noury-language", language);
  updateDocumentLanguage(language);
});

// Apply the saved language when the application starts
updateDocumentLanguage(savedLanguage);

export default i18n;
