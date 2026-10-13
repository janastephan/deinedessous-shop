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
  it.each([["1", ["pat-liv"]], ["2", ["pat-rose"]], ["3", ["pat-penelope"]], ["4", []]])("filters BH difficulty %s", (level, ids) => {
    expect(filterPatterns(PRODUCTS, PROJECTS, "bh", level).map((p) => p.id)).toEqual(ids);
  });
  it("resets both filters to all 15 actual patterns", () => {
    expect(filterPatterns(PRODUCTS, PROJECTS)).toHaveLength(15);
  });
});