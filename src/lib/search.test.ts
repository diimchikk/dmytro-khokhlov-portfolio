import { describe, expect, it } from "vitest";
import { projects } from "../content/portfolio";
import { searchProjects } from "./search";

describe("searchProjects", () => {
  it("matches technology terms without regard to case", () => {
    const result = searchProjects(projects, "jItO", "all", "en");

    expect(result.map((project) => project.id)).toEqual(["apedex"]);
  });

  it("keeps the active category filter and returns an empty result for no matches", () => {
    const result = searchProjects(projects, "no-such-project", "trading", "en");

    expect(result).toEqual([]);
  });

  it("searches Ukrainian project copy", () => {
    const result = searchProjects(projects, "реальному", "all", "uk");

    expect(result.map((project) => project.id)).toContain("apedex");
  });
});
