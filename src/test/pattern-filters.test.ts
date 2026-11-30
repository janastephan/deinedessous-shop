import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/catalog";
import { PROJECTS } from "@/data/projects";
import { filterCourseProjects, filterPatterns } from "@/lib/pattern-filters";

describe("Schnittmuster filters", () => {
  it.each([
    ["set", ["pat-liv", "pat-hannah", "pat-samantha", "pat-sandra", "pat-lydia", "pat-leonie"]],
    ["bh", ["pat-rose", "pat-penelope", "pat-liv"]],
    ["hoeschen", ["pat-franziska", "pat-hannah"]],
    ["body", ["pat-cleo", "pat-wibke"]],
    ["bikini", ["pat-rose", "pat-liv", "pat-franziska", "pat-hannah", "pat-rosalie", "pat-samantha"]],
    ["badeanzug", ["pat-eugenie", "pat-michaela", "pat-kora"]],
  ])("filters project %s including both parts", (type, ids) => {
    expect(filterPatterns(PRODUCTS, PROJECTS, type).map((p) => p.id)).toEqual(ids);
  });
  it.each([["1", ["pat-liv"]], ["2", ["pat-rose"]], ["3", ["pat-penelope"]]])("filters BH cup classification %s", (level, ids) => {
    expect(filterPatterns(PRODUCTS, PROJECTS, "bh", level).map((p) => p.id)).toEqual(ids);
  });
  it("resets both filters to all 15 actual patterns", () => {
    expect(filterPatterns(PRODUCTS, PROJECTS)).toHaveLength(15);
  });
});

describe("Project course cup classification filter", () => {
  it("filters courses by level, combined with the category", () => {
    const erste = filterCourseProjects(PROJECTS, undefined, 1);
    expect(erste.length).toBeGreaterThan(0);
    expect(erste.every((p) => p.cupType === 1)).toBe(true);
    expect(filterCourseProjects(PROJECTS, "bh", 1).map((p) => p.slug)).toEqual(["bh-liv"]);
    expect(filterCourseProjects(PROJECTS, "badeanzug", 1)).toEqual([]);
    expect(filterCourseProjects(PROJECTS, "badeanzug", 3).map((p) => p.slug)).toEqual(["badeanzug-eugenie"]);
  });
  it("ignores an unknown level and shows all courses", () => {
    expect(filterCourseProjects(PROJECTS, undefined, 9)).toEqual(PROJECTS);
  });
  it("includes the three-part Rosalie bikini in courses and both pattern parts", () => {
    expect(filterCourseProjects(PROJECTS, "bikini", 3).map((p) => p.slug)).toEqual(["bikini-rosalie-samantha"]);
    expect(filterPatterns(PRODUCTS, PROJECTS, "bikini", "3").map((p) => p.id)).toEqual(["pat-rosalie", "pat-samantha"]);
    expect(filterCourseProjects(PROJECTS, "bikini", 2).map((p) => p.slug)).toEqual(["bikini-rose-franziska"]);
  });
  it("without filters shows every project as a course", () => {
    expect(filterCourseProjects(PROJECTS)).toEqual(PROJECTS);
  });
});