import type { ShopifyProduct, ShopifyVariant, CartProduct } from "./shopify";
import { MATERIAL_GROUPS } from "@/data/material-groups";
import { ELASTIC_LENGTHS, FABRIC_LENGTHS, unitMeters } from "./material-units";
type MaterialProduct = Pick<ShopifyProduct, "category" | "productType" | "tags" | "unit">;
export function materialCategory(product: MaterialProduct) { return product.category?.value ?? product.productType; }
export function liveLengths(product: MaterialProduct) {
  const category = materialCategory(product);
  const group = MATERIAL_GROUPS.find((g) => g.categories.some((c) => c === category) || product.tags.includes(`material-group:${g.slug}`));
  return group?.slug === "gummis-baender" ? ELASTIC_LENGTHS : group?.slug === "spitze-stoffe" ? FABRIC_LENGTHS : undefined;
}
export function quantityForLength(product: MaterialProduct, variant: ShopifyVariant, length?: number): number | undefined {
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
export function cartQuantitySteps(product: CartProduct, variant: ShopifyVariant, quantity: number) {
  const lengths = liveLengths(product);
  if (!lengths) return { previous: quantity - 1, next: quantity + 1, label: String(quantity) };
  const option = variant.selectedOptions.find((o) => /^(länge|length)$/i.test(o.name));
  if (option) return { previous: undefined, next: undefined, label: `${quantity} × ${option.value}` };
  const unit = unitMeters(product.unit?.value ?? "");
  if (!unit) return { previous: undefined, next: undefined, label: String(quantity) };
  const quantities = lengths.map((l) => quantityForLength(product, variant, l)).filter((q): q is number => q !== undefined);
  return { previous: quantities.filter((q) => q < quantity).at(-1), next: quantities.find((q) => q > quantity), label: `${(quantity * unit).toLocaleString("de-DE")} m` };
}