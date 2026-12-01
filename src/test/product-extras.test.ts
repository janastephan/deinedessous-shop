import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/projects";
import { PRODUCTS } from "@/data/catalog";
import { missingLines, projectUsingPattern, projectUsingProduct, relatedProducts, assembleLabel, grandTotalCents } from "@/lib/product-extras";

describe("product extras", () => {
  it("adds checked extras like needles and thread to the grand total", () => {
    expect(grandTotalCents(1490, [])).toBe(1490);
    expect(grandTotalCents(1490, [490])).toBe(1980);
    expect(grandTotalCents(1490, [490, 590])).toBe(2570);
  });

  it("finds a BH project using a BOM product and lists the rest as missing", () => {
    const bh = PROJECTS.find((p) => p.type === "bh")!;
    const id = bh.bom[0]!.defaultProductId;
    expect(projectUsingProduct(PROJECTS, id)?.type).toBe("bh");
    const { missing, total } = missingLines(bh, id);
    expect(total).toBe(bh.bom.length);
    expect(missing.some((l) => l.defaultProductId === id)).toBe(false);
  });
  it("never recommends the product itself", () => {
    const p = PRODUCTS[0]!;
    expect(relatedProducts(PRODUCTS, p, [p.category]).some((x) => x.id === p.id)).toBe(false);
  });
  it("maps each pattern to an example project, preferring a BH", () => {
    const patterns = PRODUCTS.filter((p) => p.category === "schnittmuster");
    expect(patterns.length).toBeGreaterThan(0);
    for (const pat of patterns) {
      const project = projectUsingPattern(PROJECTS, pat.id);
      if (!project) continue; // e. g. pat-samantha has no project yet — box stays hidden
      expect(project.patternProductId === pat.id
        || project.patternParts?.some((part) => part.patternProductId === pat.id)).toBe(true);
    }
    expect(projectUsingPattern(PROJECTS, "pat-rose")!.slug).toBe("bh-rose");
    expect(projectUsingPattern(PROJECTS, "pat-liv")!.slug).toBe("bh-liv");
    expect(assembleLabel("bh")).toBe("BH Set zusammenstellen");
    expect(assembleLabel("bikini")).toBe("Bikini zusammenstellen");
  });
});
