import type { Locale, PortfolioProject, ProjectFilter } from "../content/portfolio";

function normalized(value: string, locale: Locale): string {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase(locale === "uk" ? "uk-UA" : "en-US")
    .trim();
}

export function searchProjects(
  projects: PortfolioProject[],
  query: string,
  category: ProjectFilter,
  locale: Locale,
): PortfolioProject[] {
  const searchTerm = normalized(query, locale);

  return projects.filter((project) => {
    const matchesCategory = category === "all" || project.category === category;
    if (!matchesCategory) return false;
    if (!searchTerm) return true;

    const story = project.details[locale];
    const searchable = [
      project.title[locale],
      project.summary[locale],
      project.employer,
      project.product ?? "",
      project.role[locale],
      project.period[locale],
      project.stack.join(" "),
      project.metrics.map(({ value, label }) => `${value} ${label[locale]}`).join(" "),
      story.problem,
      story.approach,
      story.contributions.join(" "),
      story.outcome,
    ].join(" ");

    return normalized(searchable, locale).includes(searchTerm);
  });
}

