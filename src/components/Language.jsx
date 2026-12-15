import { createContext, useState, useEffect } from "react";
import nl from "./locales/nl.json";
import en from "./locales/en.json";

const translations = { nl, en };

export const LanguageContext = createContext({
  lang: "nl",
  changeLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }) {
  // Standaard Nederlands; bezoeker kiest zelf, keuze blijft bewaard
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") === "en" ? "en" : "nl";
    } catch {
      return "nl";
    }
  });

  const changeLang = (newLang) => {
    setLang(newLang);
    try {
      localStorage.setItem("lang", newLang);
    } catch {
      /* localStorage niet beschikbaar: negeren */
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // t("nav.home") -> zoekt de tekst op in het juiste taalbestand.
  // Werkt ook voor lijsten (bijv. t("about.softSkills") geeft een array).
  const t = (key) => {
    const value = key
      .split(".")
      .reduce((obj, k) => (obj == null ? undefined : obj[k]), translations[lang]);
    return value ?? key; // ontbreekt de key? dan zie je de key op de pagina
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
