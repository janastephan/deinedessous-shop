import type { PackageArticle, Product } from "@/data/types";
import { STOFFPAKETE } from "@/data/stoffpakete";
import { formatMeter, salesUnits } from "@/lib/material-units";

/**
 * Stoffpakete: fest kombinierte Einzelartikel aus dem Materialkatalog.
 * Der Preis ist die Summe dieser Artikel und wird hier gerechnet – er wird nicht erfunden.
 */

export interface PackageItem { product: Product; amount: string; cents: number }

/** Einzelartikel eines Pakets mit Menge und Preis. */
export function packageContents(articles: PackageArticle[], products: Product[]): PackageItem[] {
  const byId = new Map(products.map((p) => [p.id, p]));
  return articles.flatMap((article) => {
    const product = byId.get(article.productId);
    if (!product) return [];
    const units = article.meters !== undefined ? salesUnits(article.meters, product.unit) : article.qty ?? 1;
    const amount = article.meters !== undefined ? formatMeter(article.meters) : `${article.qty ?? 1} × ${product.unit}`;
    return [{ product, amount, cents: Math.round(product.price * units) }];
  });
}

/** Was das Paket kostet: Summe seiner Artikel. */
export function packageTotal(articles: PackageArticle[], products: Product[]): number {
  return packageContents(articles, products).reduce((sum, item) => sum + item.cents, 0);
}

/** Farben, die alle Artikel des Pakets gemeinsam haben. */
function sharedColors(articles: PackageArticle[], products: Product[]) {
  const lists = articles
    .map((a) => products.find((p) => p.id === a.productId)?.colors ?? [])
    .filter((colors) => colors.length > 0);
  if (lists.length === 0) return [];
  return lists.reduce((common, colors) => common.filter((c) => colors.includes(c)));
}

/** Ein Produkt pro Stoffpaket, Kategorie "stoffpakete". */
export function stoffpaketeProdukte(products: Product[]): Product[] {
  return STOFFPAKETE.map((def) => ({
    id: `stoffpaket-${def.id}`,
    name: def.name,
    category: "stoffpakete",
    price: packageTotal(def.articles, products),
    unit: "Set",
    colors: def.colors ?? sharedColors(def.articles, products),
    stock: "in_stock",
    description: def.description,
    packageArticles: def.articles,
  } satisfies Product));
}
