/**
 * Größentabellen nach Körperteil.
 * Die BH-Werte stehen in projects.ts (sizeLabels). Hier die Werte für
 * Höschen und Bikiniunterteile – Demo-Werte, echte Maße folgen.
 */
export const HIP_SIZE_LABELS: Record<number, string> = {
  1: "Gruppe 1 · Hüfte 84–92 cm",
  2: "Gruppe 2 · Hüfte 92–100 cm",
  3: "Gruppe 3 · Hüfte 100–108 cm",
  4: "Gruppe 4 · Hüfte 108–116 cm",
  5: "Gruppe 5 · Hüfte 116–124 cm",
};

export type SizeKind = "bra" | "hip";

/** Höschen und Bikiniunterteile werden nach dem Hüftumfang gewählt. */
export function isHipPart(label: string): boolean {
  return /h[oö]sch|unterteil/i.test(label);
}

export function sizeLabel(kind: SizeKind, group: number, braLabels: Record<number, string>): string {
  return (kind === "hip" ? HIP_SIZE_LABELS[group] : braLabels[group]) ?? `Gruppe ${group}`;
}
