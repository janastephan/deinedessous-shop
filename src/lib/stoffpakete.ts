import type { ColorId, PackageArticle, Product } from "@/data/types";
import { STOFFPAKETE, type StoffpaketDefinition } from "@/data/stoffpakete";
import { formatMeter, salesUnits } from "@/lib/material-units";

/**
 * Stoffpakete: fest kombinierte Einzelartikel aus dem Materialkatalog.
 * Der Preis ist die Summe dieser Artikel und wird hier gerechnet – er wird nicht erfunden.
 * Die Farbe eines Pakets ist die Summe der Farben, die seine Artikel laut Definition haben.
 */

export interface PackageItem { product: Product; amount: string; cents: number; color?: ColorId }

/** Einzelartikel eines Pakets mit Menge, Preis und der im Paket festgelegten Farbe. */
export function packageContents(articles: PackageArticle[], products: Product[]): PackageItem[] {
  const byId = new Map(products.map((p) => [p.id, p]));
  return articles.flatMap((article) => {
    const product = byId.get(article.productId);
    if (!product) return [];
    const units = article.meters !== undefined ? salesUnits(article.meters, product.unit) : article.qty ?? 1;
    const amount = article.meters !== undefined ? formatMeter(article.meters) : `${article.qty ?? 1} × ${product.unit}`;
    return [{ product, amount, cents: Math.round(product.price * units), ...(article.color ? { color: article.color } : {}) }];
  });
}

/** Die Farben des Pakets: die festgelegten Farben seiner Artikel, in Reihenfolge, ohne Duplikate. */
export function packageColors(articles: PackageArticle[]): ColorId[] {
  return [...new Set(articles.map((a) => a.color).filter((c): c is ColorId => !!c))];
}

/** Was das Paket kostet: Summe seiner Artikel. */
export function packageTotal(articles: PackageArticle[], products: Product[]): number {
  return packageContents(articles, products).reduce((sum, item) => sum + item.cents, 0);
}

/** Ein Produkt pro Stoffpaket, Kategorie "stoffpakete". */
export function stoffpaketeProdukte(products: Product[], definitions: StoffpaketDefinition[] = STOFFPAKETE): Product[] {
  return definitions.map((def) => ({
    id: `stoffpaket-${def.id}`,
    name: def.name,
    category: "stoffpakete",
    price: packageTotal(def.articles, products),
    unit: "Set",
    colors: packageColors(def.articles),
    stock: "in_stock",
    description: def.description,
    packageArticles: def.articles,
  } satisfies Product));
}
