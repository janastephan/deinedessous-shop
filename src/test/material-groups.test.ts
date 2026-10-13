import { expect, it } from "vitest";
import { COLOR_FILTER_GROUPS, MATERIAL_GROUPS, getMaterialGroup } from "@/data/material-groups";
import { NAV } from "@/data/navigation";

it("places decoration immediately before wires", () => {
  const slugs = MATERIAL_GROUPS.map((g) => g.slug);
  expect(slugs.indexOf("veredeln")).toBe(slugs.indexOf("buegel-passbuegelsets") - 1);
  expect(slugs).toContain("veredeln");
});
it("offers color and code filters on the finishing page", () => {
  expect(COLOR_FILTER_GROUPS).toContain("veredeln");
});
it("links finishing directly without a submenu", () => {
  const item = NAV.find((entry) => entry.to === "/materialien")?.children?.find((entry) => entry.group === "veredeln");
  expect(item?.to).toBe("/materialien/$group");
  expect(item?.children).toBeUndefined();
});
it("includes the additional fabric categories", () => {
  expect(getMaterialGroup("spitze-stoffe")?.categories).toEqual(expect.arrayContaining(["klebecharmeuse", "laminat", "cupfutter"]));
});
it("keeps bügelband only under gummis & bänder", () => {
  expect(getMaterialGroup("gummis-baender")?.categories).toContain("buegelband");
  expect(getMaterialGroup("buegel-passbuegelsets")?.categories).not.toContain("buegelband");
});
it("offers wire series 1–19 on the wires page", () => {
  const categories = getMaterialGroup("buegel-passbuegelsets")?.categories ?? [];
  for (let i = 1; i <= 19; i++) expect(categories).toContain(`serie-${i}`);
  expect(categories.filter((c) => c.startsWith("serie-"))).toHaveLength(19);
});
it("keeps last-chance offers empty until supplied", () => {
  expect(MATERIAL_GROUPS.at(-1)?.slug).toBe("letzte-chance");
  expect(getMaterialGroup("letzte-chance")?.categories).toEqual([]);
  expect(getMaterialGroup("letzte-chance")?.extraProducts ?? []).toEqual([]);
});