import { describe, expect, it } from "vitest";
import { getProject } from "@/data/projects";
import { COLORS } from "@/data/catalog";
import { addFromCatalog, buildLines, catalogFor, initialState, linesTotal, replaceSlot, setVariant, toggleSlot } from "@/lib/configurator";
import { eligibleCourses, mergeLines, pruneCourses } from "@/lib/cart";

const rose = getProject("bh-rose");
if (!rose) throw new Error("Rose project missing");

describe("BH Rose configurator", () => {
  it("preselects all 12 materials (plus the free course)", () => {
    const lines = buildLines(rose, initialState(rose));
    expect(lines.filter((l) => l.productId !== "course-rose")).toHaveLength(12);
    expect(lines.some((l) => l.productId === "course-rose")).toBe(true);
  });

  it("deselecting a material removes it and lowers the price", () => {
    const s = initialState(rose);
    const before = linesTotal(buildLines(rose, s));
    const after = buildLines(rose, toggleSlot(s, "lace"));
    expect(after.some((l) => l.productId === "lace-florale")).toBe(false);
    expect(linesTotal(after)).toBeLessThan(before);
  });

  it("swapping replaces the original product instead of adding it", () => {
    const lines = buildLines(rose, replaceSlot(initialState(rose), "lace", "lace-chantilly"));
    expect(lines.some((l) => l.productId === "lace-florale")).toBe(false);
    expect(lines.filter((l) => l.productId === "lace-chantilly")).toHaveLength(1);
  });

  it("adding a same-category product from the catalog replaces the slot", () => {
    const lines = buildLines(rose, addFromCatalog(rose, initialState(rose), "lycra-glanz"));
    expect(lines.some((l) => l.productId === "lycra-matt")).toBe(false);
    expect(lines.filter((l) => l.productId !== "course-rose")).toHaveLength(12);
  });

  it("'ohne Bügel' removes wires and channeling", () => {
    const lines = buildLines(rose, setVariant(rose, initialState(rose), "wire", "ohne"));
    expect(lines.some((l) => l.productId === "wire-std" || l.productId === "chan-10")).toBe(false);
  });

  it("thread and needles are not selected by default and add 5,90 € / 4,90 €", () => {
    const s = initialState(rose);
    const base = linesTotal(buildLines(rose, s));
    expect(linesTotal(buildLines(rose, { ...s, thread: { checked: true }, needles: true }))).toBe(base + 590 + 490);
  });
});

describe("free course", () => {
  const course = { key: "course-rose:-", productId: "course-rose", name: "Kurs", qty: 1, unit: "Zugang", unitPrice: 0 };
  const pattern = { key: "pat-rose:-", productId: "pat-rose", name: "Rose", qty: 1, unit: "Stück", unitPrice: 1490 };

  it("lies in the package automatically for 0 euros once the pattern is selected, and can be removed", () => {
    const state = initialState(rose);
    expect(state.course).toBe(true);
    expect(buildLines(rose, state).find((line) => line.productId === "course-rose")).toMatchObject({ qty: 1, unitPrice: 0 });
    const withoutCourse = buildLines(rose, { ...state, course: false });
    expect(withoutCourse.some((line) => line.productId === "course-rose")).toBe(false);
    expect(linesTotal(buildLines(rose, state))).toBe(linesTotal(withoutCourse));
  });

  it("does not add the selected course when its matching pattern is deselected", () => {
    const state = toggleSlot({ ...initialState(rose), course: true }, "pattern");
    expect(buildLines(rose, state).some((line) => line.productId === "course-rose")).toBe(false);
  });

  it("is offered only when the Rose pattern is in the cart", () => {
    expect(eligibleCourses([])).toHaveLength(0);
    expect(eligibleCourses([pattern])).toHaveLength(1);
  });

  it("is removed when the pattern is removed", () => {
    expect(pruneCourses([course])).toHaveLength(0);
    expect(pruneCourses([pattern, course])).toHaveLength(2);
  });

  it("pattern is never added twice", () => {
    expect(mergeLines([pattern], [pattern])[0]?.qty).toBe(1);
  });
});

describe("course for sets", () => {
  const set = getProject("set-hannah-liv")!;
  it("needs both patterns before the free course is added", () => {
    const on = { ...initialState(set), course: true };
    expect(buildLines(set, on).some((l) => l.productId === "course-set-hannah-liv")).toBe(true);
    expect(buildLines(set, toggleSlot(on, "pattern2")).some((l) => l.productId === "course-set-hannah-liv")).toBe(false);
  });
});

describe("Farbpalette", () => {
  it("filters the material catalog by colour and restores all colours", () => {
    const all = catalogFor(rose, "alle", 3);
    const red = catalogFor(rose, "rot", 3);
    expect(all.length).toBeGreaterThan(red.length);
    expect(red.every((p) => p.colors.length === 0 || p.colors.includes("rot"))).toBe(true);
    expect(all.some((p) => p.colors.length > 0 && !p.colors.includes("rot"))).toBe(true);
  });
  it("offers exactly the fourteen agreed colours", () => {
    expect(COLORS.map((c) => c.id)).toEqual([
      "schwarz", "weiss", "creme", "gelb", "orange", "rot", "bordeaux",
      "blau", "hellblau", "gruen", "hellgruen", "lila", "pink", "braun",
    ]);
  });

  it("labels every colour in German", () => {
    expect(COLORS.map((c) => c.label)).toEqual([
      "Schwarz", "Weiß", "Creme", "Gelb", "Orange", "Rot", "Bordeaux",
      "Blau", "Hellblau", "Grün", "Hellgrün", "Lila", "Pink", "Braun",
    ]);
  });
});
