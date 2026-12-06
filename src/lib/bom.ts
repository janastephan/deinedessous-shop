import type { BomLine, Project } from "@/data/types";

/**
 * Reine Stücklisten-Regeln eines Projekts. Steht bewusst ohne Katalog-Bezug da,
 * damit auch Paket-Daten (Stoffpakete) daraus rechnen können.
 */

export function defaultVariants(project: Project): Record<string, string> {
  return Object.fromEntries(project.variants.map((v) => [v.id, v.options[0]?.id ?? ""]));
}

/** BOM after applying variant rules (removed slots, overridden defaults). */
export function activeBom(project: Project, variants: Record<string, string>): BomLine[] {
  const excluded = new Set<string>();
  const overrides: Record<string, string> = {};
  for (const field of project.variants) {
    const opt = field.options.find((o) => o.id === variants[field.id]);
    opt?.excludeSlots?.forEach((s) => excluded.add(s));
    Object.assign(overrides, opt?.slotDefaults ?? {});
  }
  return project.bom
    .filter((l) => !excluded.has(l.slot))
    .map((l) => { const o = overrides[l.slot]; return o ? { ...l, defaultProductId: o } : l; });
}

/** The project's own pattern products — both parts for sets & bikinis. */
export function ownPatterns(project: Project): Set<string> {
  return new Set([project.patternProductId, ...(project.patternParts?.map((p) => p.patternProductId) ?? [])]);
}
