import type { Locale, PortfolioCopy, PortfolioProject } from "../content/portfolio";

interface ProjectDetailProps {
  copy: PortfolioCopy;
  locale: Locale;
  project: PortfolioProject | undefined;
  onClose: () => void;
}

export function ProjectDetail({ copy, locale, project, onClose }: ProjectDetailProps) {
  if (!project) return null;
  const story = project.details[locale];

  return (
    <section className="project-detail section-wrap" id="project-detail" aria-labelledby="project-detail-title">
      <div className="detail-topline">
        <p className="eyebrow"><span className="section-index">CASE / {project.id.toUpperCase()}</span>{project.period[locale]}</p>
        <button className="detail-close" type="button" onClick={onClose}><span aria-hidden="true">×</span>{copy.detail.close}</button>
      </div>
      <div className="detail-heading">
        <div>
          <p className="detail-kicker">{project.product ? `${project.employer} / ${project.product}` : project.employer}</p>
          <h2 id="project-detail-title" tabIndex={-1}>{project.title[locale]}</h2>
          <p className="detail-summary">{project.summary[locale]}</p>
        </div>
        <dl className="project-credits">
          <div><dt>{copy.detail.employer}</dt><dd>{project.employer}</dd></div>
          {project.product && <div><dt>{copy.detail.product}</dt><dd>{project.product}</dd></div>}
          <div><dt>{locale === "en" ? "Role" : "Роль"}</dt><dd>{project.role[locale]}</dd></div>
        </dl>
      </div>

      {project.metrics.length > 0 && (
        <div className="detail-metrics">
          {project.metrics.map((metric) => <div className="detail-metric" key={`${metric.value}-${metric.label.en}`}><strong>{metric.value}</strong><span>{metric.label[locale]}</span></div>)}
        </div>
      )}

      <div className="story-grid">
        <article className="story-block"><p className="story-index">01</p><h3>{copy.detail.problem}</h3><p>{story.problem}</p></article>
        <article className="story-block"><p className="story-index">02</p><h3>{copy.detail.approach}</h3><p>{story.approach}</p></article>
        <article className="story-block"><p className="story-index">03</p><h3>{copy.detail.contributions}</h3><ul>{story.contributions.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </div>
      <div className="outcome-band"><span className="section-index">{copy.detail.outcome.toUpperCase()}</span><p>{story.outcome}</p></div>
      <div className="detail-stack"><span>{copy.work.stack}</span><div className="tag-row">{project.stack.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}</div></div>
    </section>
  );
}
