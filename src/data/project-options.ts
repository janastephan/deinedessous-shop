import type { Project, VariantField } from "./types";

/** Demo preferences; no new sellable article or price is fabricated. */
export function projectOptions(project: Project): VariantField[] {
  const fields: VariantField[] = [];
  const has = (slot: string) => project.bom.some((line) => line.slot === slot);
  if (has("wires")) {
    fields.push(
      { id: "wire", label: "Bügel", options: [
        { id: "mit", label: "Mit Bügel" },
        { id: "ohne", label: "Ohne Bügel", excludeSlots: ["wires", "channel"] },
      ] },
      { id: "wireSize", label: "Bügelgröße", visibleWhen: { field: "wire", value: "mit" },
        // Demo: recommended wire size follows the chosen size group (1–13).
        recommendedBySize: Object.fromEntries([1, 2, 3, 4, 5].map((g) => [g, String(g)])),
        options: Array.from({ length: 13 }, (_, i) => ({ id: String(i + 1), label: project.wireSeries ? `${project.wireSeries}.${i + 1}` : `Größe ${i + 1}` })) },
    );
  }
  if (has("straps")) fields.push({ id: "strap", label: "Trägerbreite", recommendedBySize: { 1: "12", 2: "12", 3: "14", 4: "14", 5: "14" }, options: [
    { id: "0.8", label: "Sehr schmal · 8 mm" },
    { id: "12", label: "Schmal · 12 mm" },
    { id: "14", label: "Mittel · 14 mm" },
    { id: "16", label: "Breit · 16 mm" },
    { id: "18", label: "Extra breit · 18 mm" },
    { id: "20", label: "Super extra breit · 20 mm" },
  ] });
  if (has("hook")) fields.push({ id: "hook", label: "Verschlussbreite", recommendedBySize: { 1: "2", 2: "2", 3: "3", 4: "3", 5: "3" }, options:
    [1, 2, 3, 4, 5].map((n) => ({ id: String(n), label: n === 1 ? "1 Reihe" : `${n} Reihen` })) });
  const elasticLabel = project.type === "hoeschen" ? "Bund"
    : project.type === "bh" ? "Unterbrustgummi"
    : project.type === "set" || project.type === "bikini" ? "Bund und Unterbrustgummi" : null;
  if (elasticLabel) fields.push({ id: "elasticWidth", label: elasticLabel, recommendedBySize: { 1: "mittel", 2: "mittel", 3: "mittel", 4: "mittel", 5: "mittel" }, options: [
    { id: "breit", label: "Breit" }, { id: "mittel", label: "Mittel" }, { id: "duenn", label: "Dünn" },
  ] });
  return fields;
}
