import { describe, expect, it } from "vitest";
import { projects } from "./portfolio";

describe("portfolio project content", () => {
  it("attributes the ApeDex exchange work to Digwex in one project entry", () => {
    const apedexEntries = projects.filter((project) => project.product === "ApeDex");

    expect(apedexEntries).toHaveLength(1);
    expect(apedexEntries[0]?.employer).toBe("Digwex");
  });

  it("provides English and Ukrainian copy for every project", () => {
    expect(projects.length).toBeGreaterThanOrEqual(4);
    for (const project of projects) {
      expect(project.title.en).toBeTruthy();
      expect(project.title.uk).toBeTruthy();
      expect(project.summary.en).toBeTruthy();
      expect(project.summary.uk).toBeTruthy();
      expect(project.details.en.outcome).toBeTruthy();
      expect(project.details.uk.outcome).toBeTruthy();
    }
  });
});
