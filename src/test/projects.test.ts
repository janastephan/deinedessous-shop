import { describe, expect, it } from "vitest";
import { PROJECTS, getProject } from "@/data/projects";
import { MENU_PROJECTS } from "@/data/menu-projects";
import { PRODUCTS } from "@/data/catalog";
import { buildLines, initialState } from "@/lib/configurator";

describe("Projektbeispiele Body, Bikini, Badeanzug", () => {
  it("jedes Projekt verweist auf ein echtes Schnittmuster im Katalog", () => {
    const ids = new Set(PRODUCTS.map((p) => p.id));
    for (const p of PROJECTS) expect(ids.has(p.patternProductId)).toBe(true);
  });

  it("die Menüpunkte von Body, Bikini und Badeanzug führen auf echte Projektseiten", () => {
    for (const key of ["body", "bikini", "badeanzug"]) {
      const entries = MENU_PROJECTS[key]?.projects ?? [];
      expect(entries.length).toBeGreaterThanOrEqual(2);
      for (const e of entries) expect(getProject(e.slug ?? "")).toBeDefined();
    }
  });

  it("Body-, Bikini- und Badeanzugprojekte haben Oberteil- und Unterteil-Material", () => {
    for (const type of ["body", "bikini", "badeanzug"] as const) {
      const list = PROJECTS.filter((p) => p.type === type);
      expect(list.length).toBeGreaterThan(0);
      for (const p of list) {
        const slots = p.bom.map((l) => l.slot);
        expect(slots).toContain("ubg");
        expect(slots).toContain("elastic");
      }
    }
  });
});

describe("Sets und Bikinis im Warenkorb", () => {
  it("Set Hannah + Liv zeigt zwei Schnittmuster mit eigenen Größen", () => {
    const set = getProject("set-hannah-liv")!;
    const state = { ...initialState(set), size: 3, size2: 2 };
    const patterns = buildLines(set, state).filter((l) => l.productId === "pat-liv" || l.productId === "pat-hannah");
    expect(patterns).toHaveLength(2);
    expect(patterns.find((l) => l.productId === "pat-liv")?.note).toBe("Gr. 3");
    expect(patterns.find((l) => l.productId === "pat-hannah")?.note).toBe("Gr. 2");
  });

  it("es gibt keine Sammel-Schnittmuster-SKUs mehr (nur echte Einzelartikel)", () => {
    expect(PRODUCTS.filter((p) => /^pat-(set|bikini)-/.test(p.id))).toHaveLength(0);
  });
});
