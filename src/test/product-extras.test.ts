import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/projects";
import { PRODUCTS } from "@/data/catalog";
import { missingLines, projectUsingProduct, relatedProducts } from "@/lib/product-extras";

describe("product extras", () => {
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
});
