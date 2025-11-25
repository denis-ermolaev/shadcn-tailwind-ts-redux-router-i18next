import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enCommon from "../public/locales/en/common.json";
import enHome from "../public/locales/en/home.json";
import ruCommon from "../public/locales/ru/common.json";
import ruHome from "../public/locales/ru/home.json";

export const defaultNS = "common" as const;
const language = localStorage.getItem("language") ?? "ru";

export const resources = {
  en: {
    common: enCommon,
    home: enHome,
  },
  ru: {
    common: ruCommon,
    home: ruHome,
  },
} as const; // <‑‑ «замораживает» объект и превращает строки в литералы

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
  // расширяем встроенный интерфейс
  interface CustomTypeOptions {
    // какой namespace будет «по умолчанию»
    defaultNS: typeof defaultNS;
    // какие ключи доступны в принципе
    resources: (typeof resources)["en"]; // ⚠️ flatten по языку!
  }
}
