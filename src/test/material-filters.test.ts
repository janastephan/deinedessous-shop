import { expect, it } from "vitest";
import type { Product } from "@/data/types";
import { filterMaterials } from "@/lib/material-filters";

const samples: Product[] = [
  { id: "lace", name: "Test", category: "spitze", price: 0, unit: "m", stock: "in_stock", colors: ["rot", "blau"], colorCodes: { rot: "TEST-R", blau: "TEST-B" } },
  { id: "elastic", name: "Test", category: "velourgummi", price: 0, unit: "m", stock: "in_stock", colors: ["blau"] },
];
it("filters materials by colour", () => {
  expect(filterMaterials(samples, "rot").map((p) => p.id)).toEqual(["lace"]);
});
it("filters exact colour codes ignoring case and whitespace", () => {
  expect(filterMaterials(samples, "", " test-r ").map((p) => p.id)).toEqual(["lace"]);
});
it("requires colour and code on the same variant", () => {
  expect(filterMaterials(samples, "blau", "TEST-R")).toEqual([]);
});
it("never invents missing colour codes", () => {
  expect(filterMaterials(samples, "", "missing")).toEqual([]);
});
it("resets both filters", () => {
  expect(filterMaterials(samples)).toEqual(samples);
});
it.each([1, 2, 3, 4, 5])("filters closures with %i rows", (rows) => {
  const closures: Product[] = [2, 3].map((value) => ({ id: `rows-${value}`, name: "Test", price: 0, unit: "Stück", stock: "in_stock", colors: ["rot"], category: "verschluesse", closureRows: value }));
  expect(filterMaterials(closures, "rot", "", rows).map((p) => p.id)).toEqual([2, 3].includes(rows) ? [`rows-${rows}`] : []);
});