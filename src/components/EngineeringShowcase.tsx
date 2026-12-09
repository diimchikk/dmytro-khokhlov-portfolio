import type { Locale } from "../content/portfolio";
import { engineeringCases } from "../content/engineeringCases";
import { PaymentFlowDemo } from "./PaymentFlowDemo";

interface EngineeringShowcaseProps {
  locale: Locale;
}

const visualizations = {
  "payment-flow": (locale: Locale) => <PaymentFlowDemo locale={locale} />,
};

const copy = {
  en: {
    eyebrow: "Engineering case",
    problem: "The problem",
    architecture: "The architecture",
    implementation: "What I implemented",
    challenges: "Hard guarantees, handled in the flow",
    providers: "Provider integrations",
    product: "Product",
    company: "Company",
    role: "Focus",
    simulated: "The interactive flow uses simulated events and amounts.",
  },
  uk: {
    eyebrow: "Інженерний кейс",
    problem: "Проблема",
    architecture: "Архітектура",
    implementation: "Що я реалізував",
    challenges: "Ключові гарантії процесу",
    providers: "Інтеграції провайдерів",
    product: "Продукт",
    company: "Компанія",
    role: "Напрям",
    simulated: "Інтерактивний потік використовує симульовані події та суми.",
  },
} as const;

export function EngineeringShowcase({ locale }: EngineeringShowcaseProps) {
  const strings = copy[locale];

  return (
    <div className="engineering-cases">
      {engineeringCases.map((engineeringCase, index) => {
        const renderVisualization = visualizations[engineeringCase.visualization];
        return (
          <section className="engineering-case section-wrap" id="work" aria-labelledby={"case-title-" + engineeringCase.id} data-engineering-case={engineeringCase.id} key={engineeringCase.id}>
            <div className="case-section-heading">
              <div>
                <p className="eyebrow"><span className="section-index">0{index + 1} /</span>{strings.eyebrow}</p>
                <p className="case-attribution">{engineeringCase.product} <span>·</span> {engineeringCase.company}</p>
                <h2 id={"case-title-" + engineeringCase.id}>{engineeringCase.title[locale]}</h2>
                <p className="case-summary">{engineeringCase.summary[locale]}</p>
                <dl className="case-meta">
                  <div><dt>{strings.product}</dt><dd>{engineeringCase.product}</dd></div>
                  <div><dt>{strings.company}</dt><dd>{engineeringCase.company}</dd></div>
                  <div><dt>{strings.role}</dt><dd>{engineeringCase.role[locale]}</dd></div>
                </dl>
              </div>
            </div>

            <div className="engineering-case-layout">
              <div className="case-narrative">
                <section className="case-narrative-block">
                  <p className="case-kicker"><span>01</span>{strings.problem}</p>
                  <p>{engineeringCase.problem[locale]}</p>
                </section>
                <section className="case-narrative-block">
                  <p className="case-kicker"><span>02</span>{strings.architecture}</p>
                  <p>{engineeringCase.solution[locale]}</p>
                  <div className="case-flow-summary" aria-label={locale === "en" ? "Architecture flow" : "Потік архітектури"}>
                    {[
                      ["Provider", "Провайдер"],
                      ["Adapter", "Адаптер"],
                      ["Orchestrator", "Оркестратор"],
                      ["Ledger", "Ledger"],
                      ["Balance", "Баланс"],
                    ].map(([en, uk], index) => (
                      <span key={en} className="case-flow-step">
                        <strong>{locale === "en" ? en : uk}</strong>
                        {index < 4 && <span aria-hidden="true">→</span>}
                      </span>
                    ))}
                  </div>
                </section>
                <section className="case-narrative-block">
                  <p className="case-kicker"><span>03</span>{strings.implementation}</p>
                  <ul className="case-responsibilities">
                    {engineeringCase.responsibilities.map((item, index) => (
                      <li key={index}><span aria-hidden="true">↳</span>{item[locale]}</li>
                    ))}
                  </ul>
                </section>
                <section className="case-narrative-block">
                  <p className="case-kicker"><span>04</span>{strings.challenges}</p>
                  <ul className="case-challenges">
                    {engineeringCase.challenges.map((item, index) => (
                      <li key={index}><span className="challenge-index">0{index + 1}</span><span>{item[locale]}</span></li>
                    ))}
                  </ul>
                </section>
                <section className="provider-section" aria-label={strings.providers}>
                  <p className="case-kicker"><span>↗</span>{strings.providers}</p>
                  <ul className="provider-list">
                    {engineeringCase.providers.map((provider) => <li key={provider}>{provider}</li>)}
                  </ul>
                </section>
              </div>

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
