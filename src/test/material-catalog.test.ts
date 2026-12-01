import { expect, it } from "vitest";
import { PRODUCTS } from "@/data/catalog";
import { PROJECTS } from "@/data/projects";
import { getMaterialGroup } from "@/data/material-groups";
import { demoCatalogProducts, demoColorOptions, demoRowOptions, inMaterialGroup } from "@/lib/material-catalog";

it("shows only pattern articles on the pattern page", () => {
  const items = demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("schnittmuster"), {});
  expect(items.map((p) => p.id)).toContain("pat-rose");
  expect(items.every((p) => p.category === "schnittmuster")).toBe(true);
});

it("keeps courses out of the all-materials list", () => {
  const items = demoCatalogProducts(PRODUCTS, PROJECTS, undefined, {});
  expect(items.some((p) => p.category === "kurs")).toBe(false);
  expect(items.map((p) => p.id)).toContain("lace-florale");
});

it("moves bügelband to elastics and keeps the fitting-wire set out of tools", () => {
  const elastics = demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("gummis-baender"), {});
  expect(elastics.map((p) => p.id)).toContain("chan-10");
  const tools = demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("werkzeug-zubehoer"), {});
  expect(tools.map((p) => p.id)).toContain("acc-thread");
  expect(tools.map((p) => p.id)).not.toContain("acc-fit-wires");
});

it("adds the fitting-wire set to the wire page through extraProducts", () => {
  const wires = demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("buegel-passbuegelsets"), {});
  expect(wires.map((p) => p.id)).toContain("acc-fit-wires");
});

it("filters closures by rows", () => {
  const closures = demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("verschluesse"), { rows: "2" });
  expect(closures.map((p) => p.id)).toEqual(["hook-2"]);
  expect(demoRowOptions(PRODUCTS, getMaterialGroup("verschluesse")).map((o) => o.value)).toEqual(["2", "3"]);
});

it("filters by colour and keeps colour-neutral articles without a colour choice", () => {
  const red = demoCatalogProducts(PRODUCTS, PROJECTS, undefined, { color: "rot" });
  expect(red.every((p) => p.colors.includes("rot"))).toBe(true);
  expect(demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("schnittmuster"), { color: "rot" })).toEqual([]);
  expect(demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("schnittmuster"), {}).length).toBeGreaterThan(0);
});

it("uses the project classification for the project filter on the pattern page", () => {
  const items = demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("schnittmuster"), { project: "bh", level: "1" });
  expect(items.map((p) => p.id)).toContain("pat-liv");
  expect(items.map((p) => p.id)).not.toContain("pat-rose");
});

it("offers only colours that exist in the group", () => {
  const values = demoColorOptions(PRODUCTS, getMaterialGroup("spitze-stoffe")).map((o) => o.value);
  expect(values).toContain("schwarz");
  expect(values).toContain("creme");
  expect(demoColorOptions(PRODUCTS, getMaterialGroup("schnittmuster"))).toEqual([]);
});

it("treats unknown group membership honestly", () => {
  const rose = PRODUCTS.find((p) => p.id === "pat-rose")!;
  expect(inMaterialGroup(rose, getMaterialGroup("gummis-baender"))).toBe(false);
  expect(inMaterialGroup(rose, getMaterialGroup("schnittmuster"))).toBe(true);
});
