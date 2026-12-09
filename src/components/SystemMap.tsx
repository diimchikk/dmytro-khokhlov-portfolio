import type { Locale, PortfolioCopy } from "../content/portfolio";

interface SystemMapProps {
  copy: PortfolioCopy;
  locale: Locale;
}

export function SystemMap({ copy, locale }: SystemMapProps) {
  const steps = locale === "en"
    ? [
        { index: "01", name: "Provider", note: "Six integration paths" },
        { index: "02", name: "Adapter", note: "Normalizes each event" },
        { index: "03", name: "Orchestrator", note: "Validates & coordinates" },
        { index: "04", name: "Transactional ledger", note: "Commits each change" },
        { index: "05", name: "User balance", note: "One source of truth" },
      ]
    : [
        { index: "01", name: "Провайдер", note: "Шість шляхів інтеграції" },
        { index: "02", name: "Адаптер", note: "Нормалізує події" },
        { index: "03", name: "Оркестратор", note: "Перевіряє й координує" },
        { index: "04", name: "Транзакційний ledger", note: "Фіксує кожну зміну" },
        { index: "05", name: "Баланс користувача", note: "Єдине джерело істини" },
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
      <div className="map-footer"><span className="signal-dot" /> {locale === "en" ? "Adapter → orchestration → atomic settlement" : "Адаптер → оркестрація → атомарний розрахунок"}</div>
    </figure>
  );
}
