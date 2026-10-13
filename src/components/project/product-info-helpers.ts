import { formatPrice } from "@/lib/configurator";
export { CATEGORIES, colorLabel } from "@/data/catalog";
export const formatPriceSafe = (cents: number) => formatPrice(cents);
