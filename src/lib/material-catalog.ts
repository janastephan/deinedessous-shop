import type { Product, Project } from "@/data/types";
import type { MaterialGroup } from "@/data/material-groups";
import { CATEGORIES, COLORS, colorLabel } from "@/data/catalog";
import { filterMaterials } from "./material-filters";
import { PATTERN_LEVELS, PATTERN_PROJECT_TYPES } from "./pattern-filters";

/** Filterzustand der Materialseiten; Werte kommen aus der URL. */
export type DemoFilters = {
  category?: string;
  project?: string;
  level?: string;
  experience?: string;
  rows?: string;
  code?: string;
  color?: string;
};

/**
 * Demo-Artikel einer Materialgruppe. Ohne Gruppe zählen alle Artikel außer
 * Onlinekurse; Gruppen steuern Kategorien, zusätzliche und ausgeschlossene Artikel.
 */
export function inMaterialGroup(product: Product, group?: MaterialGroup) {
  if (!group) return product.category !== "kurs";
  const included = group.categories.includes(product.category) || group.extraProducts?.includes(product.id);
  return !!included && !group.excludeProducts?.includes(product.id);
}

/** Projektartikel-IDs (Schnittmuster, BOM-Standard und -Alternativen) der passenden Projekte. */
function eligibleProductIds(projects: Project[], type?: string, level?: number, experience?: number) {
  const eligible = projects.filter((project) => (!type || project.type === type)
    && (!level || project.cupType === level)
    && (!experience || project.cupType === experience));
  return new Set(eligible.flatMap((project) => [
    project.patternProductId,
    ...(project.patternParts?.map((part) => part.patternProductId) ?? []),
    ...project.bom.flatMap((line) => [line.defaultProductId, ...line.alternatives]),
  ]));
}

/** Demo-Artikel einer Gruppe (oder aller Gruppen) mit den aktuellen Filtern. */
export function demoCatalogProducts(
  products: Product[],
  projects: Project[],
  group: MaterialGroup | undefined,
  filters: DemoFilters,
): Product[] {
  const type = PATTERN_PROJECT_TYPES.some((option) => option.value === filters.project) ? filters.project : undefined;
  const level = PATTERN_LEVELS.some((option) => option.value === filters.level) ? Number(filters.level) : undefined;
  const experience = PATTERN_LEVELS.some((option) => option.value === filters.experience) ? Number(filters.experience) : undefined;
  const rows = filters.rows ? Number(filters.rows) : undefined;
  const ids = eligibleProductIds(projects, type, level, experience);
  const items = products.filter((product) => inMaterialGroup(product, group)
    && (!filters.category || filters.category === "alle" || product.category === filters.category)
    && ((!type && !level && !experience) || ids.has(product.id))
    && (!rows || product.closureRows === rows));
  return filterMaterials(items, filters.color, filters.code);
}

/** Kategorien, die in der Gruppe tatsächlich als Demo-Artikel vorhanden sind. */
export function demoCategoryOptions(products: Product[], group?: MaterialGroup) {
  const present = new Set(products.filter((p) => inMaterialGroup(p, group)).map((p) => p.category));
  return CATEGORIES.filter((c) => present.has(c.id)).map((c) => ({ value: c.id, label: c.label }));
}

/** Farben, die in der Gruppe tatsächlich als Demo-Artikel vorhanden sind. */
export function demoColorOptions(products: Product[], group?: MaterialGroup) {
  const present = new Set(products.filter((p) => inMaterialGroup(p, group)).flatMap((p) => p.colors));
  return COLORS.filter((c) => present.has(c.id)).map((c) => ({ value: c.id, label: colorLabel(c.id) }));
}

/** Reihen, die in der Gruppe tatsächlich hinterlegt sind (Verschlüsse). */
export function demoRowOptions(products: Product[], group?: MaterialGroup) {
  const present = new Set(products.filter((p) => inMaterialGroup(p, group) && p.closureRows).map((p) => p.closureRows as number));
  return [...present].sort((a, b) => a - b).map((n) => ({ value: String(n), label: `${n}-reihig` }));
}
