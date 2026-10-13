import { getProduct, PRODUCTS } from "@/data/catalog";
import type { BomLine, CartLine, ColorId, Product, Project } from "@/data/types";

export type ColorChoice = ColorId | "alle";

export interface SlotState {
  checked: boolean;
  productId: string;
}

export interface ConfigState {
  color: ColorChoice;
  size: number;
  /** size group of the second pattern (sets & bikinis) */
  size2: number;
  variants: Record<string, string>;
  slots: Record<string, SlotState>;
  /** products added from the catalog that don't replace a checklist slot */
  extras: string[];
  thread: { checked: boolean; color?: ColorId };
  needles: boolean;
  course: boolean;
  measureKit: boolean;
  fitWires: boolean;
}

export const THREAD_ID = "acc-thread";
export const NEEDLES_ID = "acc-needles";
export const MEASURE_KIT_ID = "acc-measure-kit";
export const FIT_WIRES_ID = "acc-fit-wires";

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

export interface ProjectPart { label: string; name: string }

/** Sets and bikinis combine two patterns (top + bottom), each with its own size group. */
export function projectParts(project: Project): [ProjectPart, ProjectPart] | null {
  if (project.patternParts) {
    return [
      { label: project.patternParts[0].label, name: project.patternParts[0].name },
      { label: project.patternParts[1].label, name: project.patternParts[1].name },
    ];
  }
  if (project.type !== "set" && project.type !== "bikini") return null;
  const names = project.name.split(/\s*[+&]\s*/);
  if (names.length !== 2) return null;
  const [a, b] = names as [string, string];
  const [l1, l2] = project.type === "set" ? ["BH", "Höschen"] : ["Oberteil", "Unterteil"];
  return [{ label: `${l1} ${a}`, name: a }, { label: `${l2} ${b}`, name: b }];
}

/** The project's own pattern products — both parts for sets & bikinis. */
export function ownPatterns(project: Project): Set<string> {
  return new Set([project.patternProductId, ...(project.patternParts?.map((p) => p.patternProductId) ?? [])]);
}

/** Free course is eligible only while every own pattern of the project is selected. */
export function patternsSelected(project: Project, s: ConfigState): boolean {
  return [...ownPatterns(project)].every((id) =>
    Object.values(s.slots).some((x) => x.checked && x.productId === id),
  );
}

/** Size note per pattern product, shown on its cart line ("Gr. 3"). */
function sizeNoteByPattern(project: Project, s: ConfigState): Record<string, string> {
  const pp = project.patternParts;
  if (!pp) return {};
  return { [pp[0].patternProductId]: `Gr. ${s.size}`, [pp[1].patternProductId]: `Gr. ${s.size2}` };
}

export function sizeSummary(project: Project, s: ConfigState): string {
  const parts = projectParts(project);
  return parts ? `${parts[0].label}: Gr. ${s.size} · ${parts[1].label}: Gr. ${s.size2}` : `Gruppe ${s.size}`;
}

export function initialState(project: Project): ConfigState {
  const variants = defaultVariants(project);
  const size = project.sizeGroups[Math.floor(project.sizeGroups.length / 2)] ?? 1;
  // Demo: advanced detail fields start with the recommendation for the chosen size group.
  for (const f of project.variants) {
    const rec = f.recommendedBySize?.[size];
    if (rec) variants[f.id] = rec;
  }
  return {
    color: project.defaultColor,
    size,
    size2: size,
    variants,
    slots: slotsFor(project, variants),
    extras: [],
    thread: { checked: false },
    needles: false,
    // Der kostenlose Kurs liegt automatisch im Paket, sobald das Schnittmuster gewählt ist (abwählbar).
    course: true,
    measureKit: false,
    fitWires: false,
  };
}

/** Demo: re-apply the recommendations of an advanced detail field after a size change. */
export function applyRecommended(project: Project, s: ConfigState, size: number): ConfigState {
  const variants = { ...s.variants };
  for (const f of project.variants) {
    const rec = f.recommendedBySize?.[size];
    if (rec) variants[f.id] = rec;
  }
  return { ...s, variants, slots: slotsFor(project, variants, s) };
}

export function slotsFor(project: Project, variants: Record<string, string>, prev?: ConfigState) {
  const oldDefaults = prev ? Object.fromEntries(activeBom(project, prev.variants).map((l) => [l.slot, l.defaultProductId])) : {};
  const out: Record<string, SlotState> = {};
  for (const line of activeBom(project, variants)) {
    const keep = prev?.slots[line.slot];
    // keep the customer's choice unless the variant changed this slot's default
    out[line.slot] = keep && oldDefaults[line.slot] === line.defaultProductId
      ? keep
      : { checked: keep?.checked ?? true, productId: line.defaultProductId };
  }
  return out;
}

export function setVariant(project: Project, s: ConfigState, fieldId: string, optionId: string): ConfigState {
  const variants = { ...s.variants, [fieldId]: optionId };
  return { ...s, variants, slots: slotsFor(project, variants, s) };
}

/** Colour actually used for a product, given the chosen project colour. */
export function resolveColor(product: Product, choice: ColorChoice, project: Project): ColorId | undefined {
  if (product.colors.length === 0) return undefined;
  const want = choice === "alle" ? project.defaultColor : choice;
  return product.colors.includes(want) ? want : product.colors[0];
}

export function fitsSize(product: Product, size: number) {
  return !product.sizeGroups || product.sizeGroups.includes(size);
}

export function slotQty(project: Project, s: ConfigState, slot: string) {
  const line = activeBom(project, s.variants).find((l) => l.slot === slot);
  return line?.qtyBySize[s.size] ?? 1;
}

const lineFor = (p: Product, qty: number, color: ColorId | undefined, project: Project, note?: string): CartLine => ({
  key: `${p.id}:${color ?? "-"}`,
  productId: p.id,
  name: p.name,
  color,
  qty,
  unit: p.unit,
  unitPrice: p.price,
  projectSlug: project.slug,
  note,
});

/** All selected positions — only real single articles, no artificial bundles. */
export function buildLines(project: Project, s: ConfigState): CartLine[] {
  const lines: CartLine[] = [];
  const sizeNote = sizeNoteByPattern(project, s);
  for (const bom of activeBom(project, s.variants)) {
    const st = s.slots[bom.slot];
    if (!st?.checked) continue;
    const p = getProduct(st.productId);
    lines.push(lineFor(p, bom.qtyBySize[s.size] ?? 1, resolveColor(p, s.color, project), project, sizeNote[p.id]));
  }
  for (const id of s.extras) {
    const p = getProduct(id);
    lines.push(lineFor(p, 1, resolveColor(p, s.color, project), project));
  }
  if (s.thread.checked) {
    const p = getProduct(THREAD_ID);
    lines.push(lineFor(p, 1, s.thread.color ?? resolveColor(p, s.color, project), project));
  }
  if (s.needles) lines.push(lineFor(getProduct(NEEDLES_ID), 1, undefined, project));
  if (s.measureKit) lines.push(lineFor(getProduct(MEASURE_KIT_ID), 1, undefined, project));
  if (s.fitWires) lines.push(lineFor(getProduct(FIT_WIRES_ID), 1, undefined, project));
  if (s.course && project.courseProductId && patternsSelected(project, s)) {
    const course = getProduct(project.courseProductId);
    lines.push({ ...lineFor(course, 1, undefined, project, "Kostenlos zum Schnittmuster"), unitPrice: 0 });
  }
  // merge duplicates
  const merged = new Map<string, CartLine>();
  for (const l of lines) {
    const ex = merged.get(l.key);
    merged.set(l.key, ex ? { ...ex, qty: ex.qty + l.qty } : l);
  }
  return [...merged.values()];
}

export const linesTotal = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);

/** Slot a catalog product would replace (same category in active BOM). */
export function slotForProduct(project: Project, s: ConfigState, productId: string) {
  const p = getProduct(productId);
  return activeBom(project, s.variants).find((l) => getProduct(l.defaultProductId).category === p.category)?.slot;
}

export function isSelected(project: Project, s: ConfigState, productId: string) {
  if (productId === THREAD_ID) return s.thread.checked;
  if (productId === NEEDLES_ID) return s.needles;
  return Object.values(s.slots).some((x) => x.checked && x.productId === productId) || s.extras.includes(productId);
}

/** Add from catalog: replaces a matching slot (never duplicates) or adds as extra. */
export function addFromCatalog(project: Project, s: ConfigState, productId: string): ConfigState {
  if (productId === THREAD_ID) return { ...s, thread: { ...s.thread, checked: true } };
  if (productId === NEEDLES_ID) return { ...s, needles: true };
  const slot = slotForProduct(project, s, productId);
  if (slot) return { ...s, slots: { ...s.slots, [slot]: { checked: true, productId } } };
  if (s.extras.includes(productId)) return s;
  return { ...s, extras: [...s.extras, productId] };
}

export function replaceSlot(s: ConfigState, slot: string, productId: string): ConfigState {
  return { ...s, slots: { ...s.slots, [slot]: { checked: true, productId } } };
}

export function toggleSlot(s: ConfigState, slot: string): ConfigState {
  const cur = s.slots[slot];
  if (!cur) return s;
  return { ...s, slots: { ...s.slots, [slot]: { ...cur, checked: !cur.checked } } };
}

/** Products suitable for this project's catalog, filtered by colour and size. */
export function catalogFor(project: Project, choice: ColorChoice, size: number): Product[] {
  return PRODUCTS.filter((p) => {
    if (p.category === "kurs") return false;
    if (p.category === "schnittmuster" && !ownPatterns(project).has(p.id)) return false;
    if (!fitsSize(p, size)) return false;
    if (choice === "alle" || p.colors.length === 0) return true;
    return p.colors.includes(choice);
  });
}

export function alternativesFor(project: Project, s: ConfigState, slot: string): Product[] {
  const line = activeBom(project, s.variants).find((l) => l.slot === slot);
  if (!line) return [];
  const ids = [line.defaultProductId, ...line.alternatives.filter((a) => a !== line.defaultProductId)];
  const orig = project.bom.find((l) => l.slot === slot)?.defaultProductId;
  if (orig && !ids.includes(orig)) ids.push(orig);
  return ids.map(getProduct).filter((p) => fitsSize(p, s.size));
}

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(cents / 100);
