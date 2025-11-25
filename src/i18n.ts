import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enCommon from "./locales/en/common.json";
import enHome from "./locales/en/home.json";
import ruCommon from "./locales/ru/common.json";
import ruHome from "./locales/ru/home.json";

export const defaultNS = "common" as const;
const language = localStorage.getItem("language") ?? "ru";
// let language: string | null = localStorage.getItem("language");
// if (language === null){
//   language = "ru";
//   localStorage.setItem("language", "ru");
// }

export const resources = {
  en: {
    common: enCommon,
    home: enHome,
  },
  ru: {
    common: ruCommon,
    home: ruHome,
  },
} as const;

i18n.use(initReactI18next).init({
  lng: language,
  fallbackLng: "en",
  defaultNS,
  ns: ["common", "home"],
  resources,
  interpolation: { escapeValue: false },
});

export default i18n;

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: (typeof resources)["en"];
  }
}
