import type { PortfolioCopy } from "../content/portfolio";

export function Approach({ copy }: { copy: PortfolioCopy }) {
  return (
    <section className="approach-section section-wrap" id="approach" aria-labelledby="approach-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="section-index">02 /</span>{copy.approach.eyebrow}</p>
          <h2 id="approach-title">{copy.approach.title}</h2>
        </div>
        <p className="section-intro">{copy.approach.intro}</p>
      </div>
      <div className="approach-grid">
        {copy.approach.steps.map((step) => (
          <article className="approach-card" key={step.number}>
            <span className="approach-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <span className="approach-rule" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
