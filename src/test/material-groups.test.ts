import { expect, it } from "vitest";
import { MATERIAL_GROUPS, getMaterialGroup } from "@/data/material-groups";

it("places decoration immediately before wires", () => {
  const slugs = MATERIAL_GROUPS.map((g) => g.slug);
  expect(slugs.indexOf("verzierung")).toBe(slugs.indexOf("buegel-passbuegelsets") - 1);
  expect(slugs).toContain("verzierung");
});
it("resolves the three decoration categories", () => {
  expect(getMaterialGroup("verzierung")?.categories).toEqual(["schleifen", "roeschen", "charms"]);
  for (const slug of ["schleifen", "roeschen", "charms"]) expect(getMaterialGroup(slug)?.categories).toEqual([slug]);
});
it("includes the additional fabric categories", () => {
  expect(getMaterialGroup("spitze-stoffe")?.categories).toEqual(expect.arrayContaining(["klebecharmeuse", "laminat", "cupfutter"]));
});
it("keeps last-chance offers empty until supplied", () => {
  expect(MATERIAL_GROUPS.at(-1)?.slug).toBe("letzte-chance");
  expect(getMaterialGroup("letzte-chance")?.categories).toEqual([]);
  expect(getMaterialGroup("letzte-chance")?.extraProducts ?? []).toEqual([]);
});