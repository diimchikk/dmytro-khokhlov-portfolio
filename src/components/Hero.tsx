import type { Locale, PortfolioCopy } from "../content/portfolio";
import { SystemMap } from "./SystemMap";

interface HeroProps {
  copy: PortfolioCopy;
  locale: Locale;
}

export function Hero({ copy, locale }: HeroProps) {
  return (
    <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" />{copy.hero.eyebrow}</p>
        <h1 id="hero-title">{copy.hero.title}</h1>
        <p className="hero-intro">{copy.hero.intro}</p>
        <p className="experience-note"><span aria-hidden="true">✳</span>{copy.hero.years}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">{copy.hero.primary}<span aria-hidden="true">↓</span></a>
          <a className="text-link" href="#contact">{copy.hero.secondary}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-visual"><SystemMap copy={copy} locale={locale} /></div>
      <div className="hero-bottomline" aria-hidden="true"><span>NODE / HUMAN</span><span>TYPE-SAFE · EVENT-DRIVEN · OBSERVABLE</span><span>54°41′N / 25°17′E</span></div>
    </section>
  );
}
