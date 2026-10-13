import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/projects";
import { filterCategoryProjects } from "@/lib/project-filters";

describe("BH menu filters", () => {
  it.each([1, 2, 3, 4, 5])("selects only BH projects available in size group %i", (size) => {
    const rose = PROJECTS.find((project) => project.slug === "bh-rose");
    if (!rose) throw new Error("Rose fixture missing");
    const fixtures = [{ ...rose, slug: "matching", sizeGroups: [size] }, { ...rose, slug: "other", sizeGroups: [size === 5 ? 1 : size + 1] }];
    expect(filterCategoryProjects(fixtures, "bh", size).map((project) => project.slug)).toEqual(["matching"]);
  });
  it.each([
    [1, ["bh-liv"]],
    [2, ["bh-rose"]],
    [3, ["bh-penelope"]],
    [4, []],
  ])("filters difficulty %i using existing demo classifications", (difficulty, slugs) => {
    expect(filterCategoryProjects(PROJECTS, "bh", undefined, difficulty as number).map((project) => project.slug)).toEqual(slugs);
});

describe("Category filter bar", () => {
  it("shows every BH project again when no filter is active", () => {
    expect(filterCategoryProjects(PROJECTS, "bh").map((project) => project.slug)).toEqual([
      "bh-rose",
      "bh-penelope",
      "bh-liv",
    ]);
  });

  it("keeps only projects matching both the size group and the difficulty", () => {
    expect(filterCategoryProjects(PROJECTS, "bh", 2, 2).map((project) => project.slug)).toEqual(["bh-rose"]);
    expect(filterCategoryProjects(PROJECTS, "bh", 2, 3).map((project) => project.slug)).toEqual(["bh-penelope"]);
    expect(filterCategoryProjects(PROJECTS, "bh", 2, 4).map((project) => project.slug)).toEqual([]);
  });
});
});