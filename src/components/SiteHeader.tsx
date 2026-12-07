import { useState } from "react";
import type { Locale, PortfolioCopy, Theme } from "../content/portfolio";

interface SiteHeaderProps {
  copy: PortfolioCopy;
  locale: Locale;
  theme: Theme;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}

export function SiteHeader({ copy, locale, theme, onToggleLocale, onToggleTheme }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const cvHref = `${import.meta.env.BASE_URL}dmytro-khokhlov-cv.pdf`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu} aria-label={copy.controls.brandTop}>
        <span className="brand-mark" aria-hidden="true">DK</span>
        <span className="brand-name">Dmytro Khokhlov</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? copy.controls.menuClose : copy.controls.menuOpen}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((current) => !current)}
      >
        <span aria-hidden="true" className={`menu-icon${menuOpen ? " is-open" : ""}`} />
      </button>

      <nav id="primary-navigation" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label={copy.controls.navLabel}>
        <a href="#work" onClick={closeMenu}>{copy.nav.work}</a>
        <a href="#approach" onClick={closeMenu}>{copy.nav.approach}</a>
        <a href="#about" onClick={closeMenu}>{copy.nav.about}</a>
        <a href="#contact" onClick={closeMenu}>{copy.nav.contact}</a>
      </nav>

      <div className="header-tools">
        <a className="cv-link" href={cvHref} download="Dmytro-Khokhlov-CV.pdf" aria-label={copy.nav.cv}>
          <span className="cv-label">{copy.nav.cv}</span>
          <span className="cv-short" aria-hidden="true">CV</span>
          <span className="cv-arrow" aria-hidden="true">↗</span>
        </a>
        <button className="icon-button theme-toggle" type="button" onClick={onToggleTheme} aria-label={theme === "light" ? copy.controls.themeDark : copy.controls.themeLight}>
          <span aria-hidden="true" className={`theme-glyph ${theme === "light" ? "sun" : "moon"}`} />
        </button>
        <button className="language-toggle" type="button" onClick={onToggleLocale} aria-label={copy.controls.language}>
          <span aria-hidden="true">{locale === "en" ? "УК" : "EN"}</span>
        </button>
      </div>
    </header>
  );
}
