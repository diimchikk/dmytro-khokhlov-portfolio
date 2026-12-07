import { useEffect, useMemo, useRef, useState } from "react";
import { AboutContact } from "./AboutContact";
import { Approach } from "./Approach";
import { Hero } from "./Hero";
import { ProjectArchive } from "./ProjectArchive";
import { ProjectDetail } from "./ProjectDetail";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { copy, projects, type Locale, type Theme, type ThemePreference, type ProjectFilter } from "../content/portfolio";
import { searchProjects } from "../lib/search";
import { readSavedLocale, readSavedTheme, resolveTheme, saveLocalePreference, saveThemePreference } from "../lib/preferences";

function systemTheme(): Theme {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function projectFromHash(): string | null {
  if (typeof window === "undefined") return null;
  const match = window.location.hash.match(/^#project-([a-z0-9-]+)$/i);
  return match?.[1] ?? null;
}

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>(() => readSavedLocale());
  const [themePreference, setThemePreference] = useState<ThemePreference>(() => readSavedTheme());
  const [systemMode, setSystemMode] = useState<Theme>(() => systemTheme());
  const [category, setCategory] = useState<ProjectFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(() => projectFromHash());
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const previousSelection = useRef<string | null>(null);
  const theme = resolveTheme(themePreference, systemMode);
  const strings = copy[locale];

  const visibleProjects = useMemo(() => searchProjects(projects, query, category, locale), [query, category, locale]);
  const selectedProject = projects.find((project) => project.id === selectedId);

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

  useEffect(() => {
    const syncSelection = () => setSelectedId(projectFromHash());
    window.addEventListener("popstate", syncSelection);
    window.addEventListener("hashchange", syncSelection);
    return () => {
      window.removeEventListener("popstate", syncSelection);
      window.removeEventListener("hashchange", syncSelection);
    };
  }, []);

  useEffect(() => {
    if (selectedId) {
      window.requestAnimationFrame(() => document.getElementById("project-detail-title")?.focus());
    } else if (previousSelection.current) {
      openerRef.current?.focus();
    }
    previousSelection.current = selectedId;
  }, [selectedId]);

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

  const openProject = (projectId: string, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    window.history.pushState({ portfolioProject: projectId }, "", `#project-${projectId}`);
    setSelectedId(projectId);
  };

  const closeProject = () => {
    if (selectedId && window.history.state?.portfolioProject === selectedId) {
      window.history.back();
      return;
    }
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    setSelectedId(null);
  };

  return (
    <>
      <a className="skip-link" href="#main">{strings.controls.skip}</a>
      <SiteHeader copy={strings} locale={locale} theme={theme} onToggleLocale={toggleLocale} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero copy={strings} locale={locale} />
        <ProjectArchive copy={strings} locale={locale} projects={visibleProjects} category={category} query={query} onQuery={setQuery} onCategory={setCategory} onOpen={openProject} />
        <ProjectDetail copy={strings} locale={locale} project={selectedProject} onClose={closeProject} />
        <Approach copy={strings} />
        <AboutContact copy={strings} />
      </main>
      <SiteFooter copy={strings} />
    </>
  );
}
