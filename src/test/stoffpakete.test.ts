import { expect, it } from "vitest";
import { PRODUCTS } from "@/data/catalog";
import { PROJECTS } from "@/data/projects";
import { STOFFPAKETE } from "@/data/stoffpakete";
import { MATERIAL_GROUPS, getMaterialGroup } from "@/data/material-groups";
import { NAV } from "@/data/navigation";
import { catalogFor } from "@/lib/configurator";
import { demoCatalogProducts, demoCategoryOptions } from "@/lib/material-catalog";
import { packageContents, packageTotal } from "@/lib/stoffpakete";

const packages = PRODUCTS.filter((p) => p.category === "stoffpakete");
const first = STOFFPAKETE[0]!;
const rose = PROJECTS.find((p) => p.slug === "bh-rose")!;

it("offers one product per defined package", () => {
  expect(packages.map((p) => p.id)).toEqual(STOFFPAKETE.map((d) => `stoffpaket-${d.id}`));
});

it("prices every package as the sum of its real articles", () => {
  for (const def of STOFFPAKETE) {
    const pack = PRODUCTS.find((p) => p.id === `stoffpaket-${def.id}`)!;
    const sum = packageContents(def.articles, PRODUCTS).reduce((total, item) => total + item.cents, 0);
    expect(pack.price).toBe(sum);
    expect(pack.price).toBe(packageTotal(def.articles, PRODUCTS));
  }
});

it("charges the fabric in a package by the fixed sale length", () => {
  const lace = packageContents(first.articles, PRODUCTS).find((item) => item.product.id === "lace-florale")!;
  expect(lace.amount).toBe("0,5 m");
  expect(lace.cents).toBe(5 * 390);
});

it("puts only real catalog articles into a package and never a pattern", () => {
  for (const def of STOFFPAKETE) {
    for (const article of def.articles) {
      expect(PRODUCTS.some((p) => p.id === article.productId && p.category !== "stoffpakete")).toBe(true);
    }
    expect(def.articles.every((a) => !a.productId.startsWith("pat-"))).toBe(true);
  }
});

it("offers the packages on their own page directly below the patterns", () => {
  const slugs = MATERIAL_GROUPS.map((g) => g.slug);
  expect(slugs.indexOf("stoffpakete")).toBe(slugs.indexOf("schnittmuster") + 1);
  const group = getMaterialGroup("stoffpakete")!;
  const items = demoCatalogProducts(PRODUCTS, PROJECTS, group, {});
  expect(items.map((p) => p.id).sort()).toEqual(packages.map((p) => p.id).sort());
  expect(demoCategoryOptions(PRODUCTS, group).map((o) => o.value)).toEqual(["stoffpakete"]);
});

it("lists fabric packages in the materials menu below the patterns", () => {
  const labels = (NAV.find((entry) => entry.to === "/materialien")?.children ?? []).map((child) => child.label);
  expect(labels.indexOf("Stoffpakete")).toBe(labels.indexOf("Schnittmuster") + 1);
});

it("keeps packages out of the pattern page and out of the project catalog", () => {
  expect(demoCatalogProducts(PRODUCTS, PROJECTS, getMaterialGroup("schnittmuster"), {})
    .every((p) => p.category === "schnittmuster")).toBe(true);
  expect(catalogFor(rose, "alle", 3).some((p) => p.category === "stoffpakete")).toBe(false);
});

it("offers only the colours every article of the package has", () => {
  const pack = PRODUCTS.find((p) => p.id === "stoffpaket-sunshine")!;
  const lists = first.articles
    .map((a) => PRODUCTS.find((p) => p.id === a.productId)!.colors)
    .filter((colors) => colors.length > 0);
  expect(pack.colors).toEqual(lists.reduce((common, colors) => common.filter((c) => colors.includes(c))));
});
