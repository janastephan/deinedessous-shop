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
it("ignores the removed fourth classification rather than assigning articles to it", () => {
  expect(filterCatalog(PRODUCTS, PROJECTS, { experience: "4" })).toEqual(filterCatalog(PRODUCTS, PROJECTS, {}));
});
it("catalog eligibility matches the Rosalie three-part bikini for both filters", () => {
  expect(filterCatalog(PRODUCTS, PROJECTS, { project: "bikini", level: "3", experience: "3", category: "schnittmuster" }).map((p) => p.id)).toEqual(["pat-rosalie", "pat-samantha"]);
  expect(filterCatalog(PRODUCTS, PROJECTS, { project: "bikini", level: "2", experience: "3" })).toEqual([]);
});
it("combines difficulty and experience", () => {
  expect(filterCatalog(PRODUCTS, PROJECTS, { level: "1", experience: "2" })).toEqual([]);
});
it("filters by colour and missing code", () => {
  expect(filterCatalog(PRODUCTS, PROJECTS, { color: "rot" }).every((p) => p.colors.includes("rot"))).toBe(true);
  expect(filterCatalog(PRODUCTS, PROJECTS, { code: "not-supplied" })).toEqual([]);
});