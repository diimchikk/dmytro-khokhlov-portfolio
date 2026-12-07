import type { Locale, PortfolioCopy, PortfolioProject, ProjectFilter } from "../content/portfolio";

interface ProjectArchiveProps {
  copy: PortfolioCopy;
  locale: Locale;
  projects: PortfolioProject[];
  category: ProjectFilter;
  query: string;
  onCategory: (category: ProjectFilter) => void;
  onQuery: (query: string) => void;
  onOpen: (projectId: string, opener: HTMLButtonElement) => void;
}

const filters: ProjectFilter[] = ["all", "systems", "trading", "marketplace", "ai"];

export function ProjectArchive({ copy, locale, projects, category, query, onCategory, onQuery, onOpen }: ProjectArchiveProps) {
  return (
    <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
      <div className="section-heading work-heading">
        <div>
          <p className="eyebrow"><span className="section-index">01 /</span>{copy.work.eyebrow}</p>
          <h2 id="work-title">{copy.work.title}</h2>
        </div>
        <p className="section-intro">{copy.work.intro}</p>
      </div>

      <div className="project-controls">
        <label className="search-box">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">{copy.work.search}</span>
          <input type="search" aria-label={copy.work.search} placeholder={copy.work.search} value={query} onChange={(event) => onQuery(event.target.value)} />
          {query && <button type="button" className="clear-search" aria-label={locale === "en" ? "Clear search" : "Очистити пошук"} onClick={() => onQuery("")}>×</button>}
        </label>
        <p className="result-count" aria-live="polite"><span>{projects.length.toString().padStart(2, "0")}</span> {copy.work.count}</p>
        <div className="filter-list" role="group" aria-label={locale === "en" ? "Filter projects by category" : "Фільтр проєктів за категорією"}>
          {filters.map((filter) => (
            <button type="button" key={filter} className={`filter-chip${category === filter ? " is-active" : ""}`} aria-pressed={category === filter} onClick={() => onCategory(filter)}>
              {copy.work.filters[filter]}
            </button>
          ))}
        </div>
      </div>

      {projects.length > 0 ? (
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card project-card-${project.category}`} data-project-card={project.id} key={project.id}>
              <div className="project-card-header">
                <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="category-label"><span className="category-dot" />{copy.work.filters[project.category]}</span>
              </div>
              <div className="project-title-group">
                <p className="project-attribution">
                  {project.product && <><span className="attribution-key">{copy.detail.product}</span><strong>{project.product}</strong></>}
                  <span className="attribution-divider">·</span>
                  <span className="attribution-key">{copy.detail.employer}</span><strong>{project.employer}</strong>
                </p>
                <h3>{project.title[locale]}</h3>
                <p className="project-summary">{project.summary[locale]}</p>
              </div>
              <div className="metric-row" aria-label={locale === "en" ? "Project outcomes" : "Результати проєкту"}>
                {project.metrics.map((metric) => (
                  <div className="metric" key={`${metric.value}-${metric.label.en}`}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label[locale]}</span>
                  </div>
                ))}
              </div>
              <div className="project-card-bottom">
                <div className="tag-row" aria-label={copy.work.stack}>
                  {project.stack.slice(0, 4).map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
                </div>
                <button className="card-open" type="button" onClick={(event) => onOpen(project.id, event.currentTarget)}>
                  {copy.work.open}<span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state" role="status">
          <span className="empty-mark" aria-hidden="true">∅</span>
          <div><h3>{copy.work.emptyTitle}</h3><p>{copy.work.emptyBody}</p></div>
          <button type="button" className="text-link" onClick={() => { onQuery(""); onCategory("all"); }}>{locale === "en" ? "Reset filters" : "Скинути фільтри"}<span aria-hidden="true">↗</span></button>
        </div>
      )}
    </section>
  );
}
