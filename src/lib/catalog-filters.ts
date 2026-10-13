import type { Product, Project } from "@/data/types";
import { PATTERN_LEVELS, PATTERN_PROJECT_TYPES } from "./pattern-filters";
import { filterMaterials } from "./material-filters";

export interface CatalogFilters { project?: string; level?: string; experience?: string; color?: string; code?: string; category?: string }
export function filterCatalog(products: Product[], projects: Project[], filters: CatalogFilters) {
  const type = PATTERN_PROJECT_TYPES.some((o) => o.value === filters.project) ? filters.project : undefined;
  const level = PATTERN_LEVELS.some((o) => o.value === filters.level) ? Number(filters.level) : undefined;
  const experience = PATTERN_LEVELS.some((o) => o.value === filters.experience) ? Number(filters.experience) : undefined;
  const eligible = projects.filter((p) => (!type || p.type === type)
    && (!level || p.difficulty === level) && (!experience || p.difficulty === experience));
  const ids = new Set(eligible.flatMap((p) => [p.patternProductId,
    ...(p.patternParts?.map((part) => part.patternProductId) ?? []),
    ...p.bom.flatMap((line) => [line.defaultProductId, ...line.alternatives])]));
  const items = products.filter((p) => p.category !== "kurs"
    && (!filters.category || filters.category === "alle" || p.category === filters.category)
    && ((!type && !level && !experience) || ids.has(p.id)));
  return filterMaterials(items, filters.color, filters.code);
}