import type { ColorId, Product } from "@/data/types";

export function filterMaterials(products: Product[], color?: string, code?: string, rows?: number) {
  const query = code?.trim().toLocaleLowerCase() ?? "";
  return products.filter((product) => (!rows || product.closureRows === rows) && (product.colors.some((variantColor) =>
    (!color || variantColor === color)
    && (!query || product.colorCodes?.[variantColor]?.toLocaleLowerCase() === query))
    || (!color && !query && product.colors.length === 0)));
}

export function matchingMaterialColor(product: Product, color?: string, code?: string): ColorId | undefined {
  const query = code?.trim().toLocaleLowerCase() ?? "";
  return product.colors.find((variantColor) => (!color || color === variantColor)
    && (!query || product.colorCodes?.[variantColor]?.toLocaleLowerCase() === query));
}