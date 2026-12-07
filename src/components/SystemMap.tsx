import type { Locale, PortfolioCopy } from "../content/portfolio";

interface SystemMapProps {
  copy: PortfolioCopy;
  locale: Locale;
}

export function SystemMap({ copy, locale }: SystemMapProps) {
  const steps = locale === "en"
    ? [
        { index: "01", name: "Partner app", note: "Starts a sync" },
        { index: "02", name: "Shared SDK", note: "Keeps clients aligned" },
        { index: "03", name: "Event processing", note: "Deduplicates work" },
        { index: "04", name: "Analytics & progress", note: "Makes status visible" },
      ]
    : [
        { index: "01", name: "Застосунок партнера", note: "Запускає синхронізацію" },
        { index: "02", name: "Спільний SDK", note: "Узгоджує клієнти" },
        { index: "03", name: "Обробка подій", note: "Усуває дублікати" },
        { index: "04", name: "Аналітика й прогрес", note: "Показує стан" },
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
      <div className="map-footer"><span className="signal-dot" /> {locale === "en" ? "A resilient path, not a black box" : "Надійний потік без чорної скриньки"}</div>
    </figure>
  );
}
