import { expect, it } from "vitest";
import { PRODUCTS } from "@/data/catalog";
import { PROJECTS } from "@/data/projects";
import { filterCatalog } from "@/lib/catalog-filters";

it("selects articles from the BH project and its alternatives", () => {
  const ids = filterCatalog(PRODUCTS, PROJECTS, { project: "bh", level: "1" }).map((p) => p.id);
  expect(ids).toContain("pat-liv");
  expect(ids).not.toContain("pat-rose");
  expect(ids).toContain("lace-florale");
});
it.each([["1", "pat-liv"], ["2", "pat-rose"], ["3", "pat-penelope"]])("experience %s uses the same project level", (experience, id) => {
  const patterns = filterCatalog(PRODUCTS, PROJECTS, { project: "bh", experience, category: "schnittmuster" });
  expect(patterns.map((p) => p.id)).toEqual([id]);
});
it("Profi has no fabricated articles", () => {
  expect(filterCatalog(PRODUCTS, PROJECTS, { experience: "4" })).toEqual([]);
});
it("combines difficulty and experience", () => {
  expect(filterCatalog(PRODUCTS, PROJECTS, { level: "1", experience: "2" })).toEqual([]);
});
it("filters by colour and missing code", () => {
  expect(filterCatalog(PRODUCTS, PROJECTS, { color: "rot" }).every((p) => p.colors.includes("rot"))).toBe(true);
  expect(filterCatalog(PRODUCTS, PROJECTS, { code: "not-supplied" })).toEqual([]);
});