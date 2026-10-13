import { describe, expect, it } from "vitest";
import { getProject } from "@/data/projects";
import { initialState, setVariant, activeBom } from "@/lib/configurator";

const rose = getProject("bh-rose");
if (!rose) throw new Error("Missing Rose");
describe("Project option rules", () => {
  it("offers wire sizes 1 through 13 only for the with-wire selection", () => {
    const field = rose.variants.find((f) => f.id === "wireSize");
    expect(field?.options.map((o) => o.id)).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"]);
    expect(field?.visibleWhen).toEqual({ field: "wire", value: "mit" });
    const s = setVariant(rose, initialState(rose), "wire", "ohne");
    expect(activeBom(rose, s.variants).some((l) => l.slot === "wires" || l.slot === "channel")).toBe(false);
  });
  it("offers the six requested strap dimensions", () => {
    expect(rose.variants.find((f) => f.id === "strap")?.options.map((o) => Number(o.id))).toEqual([0.8, 12, 14, 16, 18, 20]);
  });
  it("offers one through five closure rows", () => {
    expect(rose.variants.find((f) => f.id === "hook")?.options.map((o) => Number(o.id))).toEqual([1, 2, 3, 4, 5]);
  });
  it.each([
    ["bh-rose", "Unterbrustgummi"], ["hoeschen-hannah", "Bund"],
    ["set-hannah-liv", "Bund und Unterbrustgummi"], ["bikini-rose-franziska", "Bund und Unterbrustgummi"],
  ])("uses the appropriate elastic choice for %s", (slug, label) => {
    const field = getProject(slug)?.variants.find((f) => f.id === "elasticWidth");
    expect(field?.label).toBe(label);
    expect(field?.options.map((o) => o.id)).toEqual(["breit", "mittel", "duenn"]);
  });
});