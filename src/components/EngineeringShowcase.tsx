import type { Locale } from "../content/portfolio";
import { engineeringCases } from "../content/engineeringCases";
import { MapDiscoveryDemo } from "./MapDiscoveryDemo";
import { PaymentFlowDemo } from "./PaymentFlowDemo";
import { TracePlaybackDemo } from "./TracePlaybackDemo";

interface EngineeringShowcaseProps {
  locale: Locale;
}

const visualizations = {
  "payment-flow": (locale: Locale) => <PaymentFlowDemo locale={locale} />,
  "partner-events": (locale: Locale) => <TracePlaybackDemo locale={locale} storyId="partner-events" />,
  "trade-execution": (locale: Locale) => <TracePlaybackDemo locale={locale} storyId="trade-execution" />,
  "map-discovery": (locale: Locale) => <MapDiscoveryDemo locale={locale} />,
};

const copy = {
  en: {
    eyebrow: "Engineering capability",
    evidence: "In practice",
    simulated: "Step-by-step trace with simulated event data.",
  },
  uk: {
    eyebrow: "Інженерна компетенція",
    evidence: "На практиці",
    simulated: "Покрокова схема на тестових даних подій.",
  },
} as const;

export function EngineeringShowcase({ locale }: EngineeringShowcaseProps) {
  const strings = copy[locale];

  return (
    <div className="engineering-cases">
      {engineeringCases.map((engineeringCase, index) => {
        const renderVisualization = visualizations[engineeringCase.visualization];
        const isFirst = index === 0;
        return (
          <section
            className="engineering-case section-wrap"
            id={isFirst ? "work" : undefined}
            aria-labelledby={"case-title-" + engineeringCase.id}
            data-engineering-case={engineeringCase.id}
            key={engineeringCase.id}
          >
            <div className="engineering-case-layout">
              <header className="case-copy">
                <p className="eyebrow">
                  <span className="section-index">{String(index + 1).padStart(2, "0")} / {String(engineeringCases.length).padStart(2, "0")}</span>
                  {strings.eyebrow}
                </p>
                <h2 id={"case-title-" + engineeringCase.id}>{engineeringCase.title[locale]}</h2>
                <p className="case-summary">{engineeringCase.summary[locale]}</p>
                <ul className="case-capabilities">
                  {engineeringCase.capabilities.map((capability) => (
                    <li key={capability[locale]}><span aria-hidden="true">+</span>{capability[locale]}</li>
                  ))}
                </ul>
                <div className="case-evidence">
                  <span>{strings.evidence}</span>
                  <strong>{engineeringCase.evidence[locale]}</strong>
                </div>
              </header>

              <aside className="case-visual" aria-label={engineeringCase.title[locale] + " — " + (locale === "en" ? "interactive demonstration" : "інтерактивна демонстрація")}>
                {renderVisualization(locale)}
                <p className="simulation-note"><span className="simulation-dot" />{strings.simulated}</p>
              </aside>
            </div>
          </section>
        );
      })}
    </div>
  );
}
