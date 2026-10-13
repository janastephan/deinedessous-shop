import type { BomLine, Product, Project } from "@/data/types";

/** First project of the given type whose BOM uses the product (default or alternative). */
export function projectUsingProduct(projects: Project[], productId: string, type: Project["type"] = "bh") {
  return projects.find(
    (p) => p.type === type && p.bom.some((l) => l.defaultProductId === productId || l.alternatives.includes(productId)),
  );
}

/** BOM lines still missing for the project once this product covers its own slot. */
export function missingLines(project: Project, productId: string): { missing: BomLine[]; total: number } {
  const missing = project.bom.filter((l) => l.defaultProductId !== productId && !l.alternatives.includes(productId));
  return { missing, total: project.bom.length };
}

/** Other in-stock articles from the same categories, never the product itself. */
export function relatedProducts(products: Product[], product: Product, categories: string[], limit = 4) {
  return products
    .filter((p) => p.id !== product.id && categories.includes(p.category) && p.stock !== "out")
    .slice(0, limit);
}
