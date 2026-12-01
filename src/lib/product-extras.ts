import type { BomLine, Product, Project } from "@/data/types";

/** First project of the given type whose BOM uses the product (default or alternative). */
export function projectUsingProduct(projects: Project[], productId: string, type: Project["type"] = "bh") {
  return projects.find(
    (p) => p.type === type && p.bom.some((l) => l.defaultProductId === productId || l.alternatives.includes(productId)),
  );
}

/** Example project for a pattern product; a BH project wins over other types (e. g. "z. B.: Rose"). */
export function projectUsingPattern(projects: Project[], patternProductId: string) {
  return projects.find((p) => p.patternProductId === patternProductId && p.type === "bh")
    ?? projects.find((p) => p.patternProductId === patternProductId);
}

/** Link label for assembling the example project's set ("BH Set zusammenstellen", "Bikini zusammenstellen", …). */
export function assembleLabel(type: Project["type"]) {
  const labels: Record<Project["type"], string> = {
    set: "Set zusammenstellen", bh: "BH Set zusammenstellen", hoeschen: "Höschen zusammenstellen",
    body: "Body zusammenstellen", bikini: "Bikini zusammenstellen", badeanzug: "Badeanzug zusammenstellen",
    korsage: "Korsage zusammenstellen",
  };
  return labels[type];
}

/** BOM lines still missing for the project once this product covers its own slot. */
export function missingLines(project: Project, productId: string): { missing: BomLine[]; total: number } {
  const missing = project.bom.filter((l) => l.defaultProductId !== productId && !l.alternatives.includes(productId));
  return { missing, total: project.bom.length };
}

/** Other in-stock articles from the same categories, never the product itself. */
/** Gesamtrechnung: Artikel plus die gewählten Zusätze, in Cent. */
export function grandTotalCents(baseCents: number, extraPrices: number[]): number {
  return extraPrices.reduce((sum, price) => sum + price, baseCents);
}

export function relatedProducts(products: Product[], product: Product, categories: string[], limit = 4) {
  return products
    .filter((p) => p.id !== product.id && categories.includes(p.category) && p.stock !== "out")
    .slice(0, limit);
}
