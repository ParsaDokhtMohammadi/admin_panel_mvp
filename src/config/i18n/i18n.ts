import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enLang from "./locales/en.json";
import faLang from "./locales/fa.json";

const resources = {
  en: {
    translation:enLang
  },
  fa: {
    translation:faLang
  }
}

i18n
  .use(initReactI18next) 
  .init({
    resources,
    fallbackLng: "en",
    lng: localStorage.getItem('language') ?? 'en',

    interpolation: {
      escapeValue: false 
    }
  });

  export default i18n;