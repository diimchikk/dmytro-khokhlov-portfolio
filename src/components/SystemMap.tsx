import type { Locale, PortfolioCopy } from "../content/portfolio";

interface SystemMapProps {
  copy: PortfolioCopy;
  locale: Locale;
}

export function SystemMap({ copy, locale }: SystemMapProps) {
  const steps = locale === "en"
    ? [
        { index: "01", name: "Event source", note: "Retries can happen" },
        { index: "02", name: "Normalize", note: "Align the payload" },
        { index: "03", name: "Validate", note: "Check scope & intent" },
        { index: "04", name: "Commit", note: "Persist one outcome" },
        { index: "05", name: "Observe", note: "Make state visible" },
      ]
    : [
        { index: "01", name: "Джерело подій", note: "Повтори можливі" },
        { index: "02", name: "Нормалізація", note: "Узгоджує payload" },
        { index: "03", name: "Перевірка", note: "Перевіряє межі й дані" },
        { index: "04", name: "Commit", note: "Фіксує один результат" },
        { index: "05", name: "Спостереження", note: "Показує стан" },
      ];

  return (
    <figure className="system-map" aria-label={`${copy.hero.mapLabel}. ${copy.hero.mapHint}`}>
      <figcaption className="system-map-caption">
        <span className="section-index">FLOW / 01</span>
        <strong>{copy.hero.mapLabel}</strong>
        <span>{copy.hero.mapHint}</span>
      </figcaption>
      <ol className="system-map-steps">
        {steps.map((step, index) => (
          <li className="map-step" key={step.index}>
            <span className="map-step-index">{step.index}</span>
            <span className="map-node" aria-hidden="true"><span /></span>
            <span className="map-step-copy"><strong>{step.name}</strong><small>{step.note}</small></span>
            {index < steps.length - 1 && <span className="map-arrow" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
      <div className="map-footer"><span className="signal-dot" /> {locale === "en" ? "Retries in · consistent state out" : "Повторний запит на вході · узгоджений стан на виході"}</div>
    </figure>
  );
}
