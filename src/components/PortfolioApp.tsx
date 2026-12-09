import { useEffect, useState } from "react";
import { AboutContact } from "./AboutContact";
import { Approach } from "./Approach";
import { EngineeringShowcase } from "./EngineeringShowcase";
import { Hero } from "./Hero";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { copy, type Locale, type Theme, type ThemePreference } from "../content/portfolio";
import { readSavedLocale, readSavedTheme, resolveTheme, saveLocalePreference, saveThemePreference } from "../lib/preferences";

function systemTheme(): Theme {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>(() => readSavedLocale());
  const [themePreference, setThemePreference] = useState<ThemePreference>(() => readSavedTheme());
  const [systemMode, setSystemMode] = useState<Theme>(() => systemTheme());
  const theme = resolveTheme(themePreference, systemMode);
  const strings = copy[locale];

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = (event: MediaQueryListEvent) => setSystemMode(event.matches ? "dark" : "light");
    setSystemMode(media.matches ? "dark" : "light");
    media.addEventListener("change", updateSystemTheme);
    return () => media.removeEventListener("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale;
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "dark" ? "#111815" : "#f6f5ef");
  }, [theme, locale]);

  const toggleLocale = () => {
    const next = locale === "en" ? "uk" : "en";
    setLocale(next);
    saveLocalePreference(next);
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setThemePreference(next);
    saveThemePreference(next);
  };

  return (
    <>
      <a className="skip-link" href="#main">{strings.controls.skip}</a>
      <SiteHeader copy={strings} locale={locale} theme={theme} onToggleLocale={toggleLocale} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero copy={strings} locale={locale} />
        <EngineeringShowcase locale={locale} />
        <Approach copy={strings} />
        <AboutContact copy={strings} />
      </main>
      <SiteFooter copy={strings} />
    </>
  );
}
