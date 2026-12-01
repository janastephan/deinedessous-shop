import type { Product } from "@/data/types";
import { MATERIAL_GROUPS } from "@/data/material-groups";

/**
 * Feste Verkaufslängen (Jana): Bänder & Gummis sowie Stoffe werden nur in
 * diesen Längen verkauft, alle anderen Artikel in Stück/Paar/Rolle etc.
 * Preise bleiben je Verkaufsunit des Artikels (z. B. pro 10 cm bei Stoffen,
 * pro 1 m bei Gummis) – die Länge wird in Units umgerechnet.
 */

/** Längen für Bänder & Gummis, in Metern. */
export const ELASTIC_LENGTHS = [0.6, 1.2, 2.8, 5];
/** Längen für Stoffe, in Metern. */
export const FABRIC_LENGTHS = [0.5, 1, 2, 5];

export function groupSlug(product: Product): string | undefined {
  return MATERIAL_GROUPS.find(
    (g) => (g.categories.includes(product.category) || g.extraProducts?.includes(product.id)) && !g.excludeProducts?.includes(product.id),
  )?.slug;
}

/** Die festen Verkaufslängen eines Artikels in Metern; undefined bei Stück/Paar/Rolle. */
export function salesLengths(product: Product): number[] | undefined {
  switch (groupSlug(product)) {
    case "gummis-baender":
      return [...ELASTIC_LENGTHS];
    case "spitze-stoffe":
      return [...FABRIC_LENGTHS];
    default:
      return undefined;
  }
}

/** Meter je Verkaufsunit („10 cm“ → 0.1, „1 m“ → 1); undefined bei Stück/Paar/Rolle. */
export function unitMeters(unit: string): number | undefined {
  const m = unit.trim().match(/^([\d.,]+)\s*(m|cm)$/);
  if (!m) return undefined;
  const value = parseFloat((m[1] ?? "").replace(",", "."));
  if (!Number.isFinite(value) || value === 0) return undefined;
  return m[2] === "cm" ? value / 100 : value;
}

/** Verkaufsunit-Menge für eine gewählte Länge (0,5 m bei „10 cm“ → 5). */
export function salesUnits(meters: number, unit: string): number {
  const u = unitMeters(unit);
  if (!u) return meters;
  return Math.round((meters / u) * 10000) / 10000;
}

/** Was die aktuelle Auswahl kostet: feste Länge in Units umgerechnet, sonst Menge × Preis. */
export function orderTotalCents(product: Product, { length, quantity = 1 }: { length?: number | undefined; quantity?: number | undefined }): number {
  const units = length !== undefined ? salesUnits(length, product.unit) : quantity;
  return Math.round(product.price * units);
}

/** Meter für eine Verkaufsunit-Menge (5 × „10 cm“ → 0.5). */
export function metersFor(qty: number, unit: string): number {
  return qty * (unitMeters(unit) ?? 0);
}

/** Meter-Länge als deutscher Text: 0.6 → „0,6 m“, 5 → „5 m“. */
export function formatMeter(meters: number): string {
  return `${new Intl.NumberFormat("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(meters)} m`;
}

/** Vorherige/nächste feste Länge um den aktuellen Wert (für die Warenkorb-Schritte). */
export function stepLength(meters: number, lengths: readonly number[], dir: -1 | 1): number | undefined {
  const eps = 1e-9;
  if (dir === -1) {
    const smaller = lengths.filter((l) => l < meters - eps);
    return smaller[smaller.length - 1];
  }
  return lengths.find((l) => l > meters + eps);
}
