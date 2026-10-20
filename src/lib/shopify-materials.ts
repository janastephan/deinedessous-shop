import type { ShopifyProduct, ShopifyVariant } from "./shopify";
import { MATERIAL_GROUPS } from "@/data/material-groups";
import { ELASTIC_LENGTHS, FABRIC_LENGTHS, unitMeters } from "./material-units";
export function materialCategory(product: ShopifyProduct) { return product.category?.value ?? product.productType; }
export function liveLengths(product: ShopifyProduct) {
  const category = materialCategory(product);
  const group = MATERIAL_GROUPS.find((g) => g.categories.some((c) => c === category) || product.tags.includes(`material-group:${g.slug}`));
  return group?.slug === "gummis-baender" ? ELASTIC_LENGTHS : group?.slug === "spitze-stoffe" ? FABRIC_LENGTHS : undefined;
}
export function quantityForLength(product: ShopifyProduct, variant: ShopifyVariant, length?: number): number | undefined {
  const allowed = liveLengths(product);
  if (!allowed) return 1;
  if (length === undefined || !allowed.includes(length)) return undefined;
  const lengthOption = variant.selectedOptions.find((o) => /^(länge|length)$/i.test(o.name));
  if (lengthOption) return unitMeters(lengthOption.value) === length ? 1 : undefined;
  const unit = unitMeters(product.unit?.value ?? "");
  if (!unit) return undefined;
  const quantity = length / unit;
  return Math.abs(quantity - Math.round(quantity)) < 1e-8 ? Math.round(quantity) : undefined;
}