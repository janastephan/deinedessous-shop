import { expect, it } from "vitest";
import { PRODUCTS } from "@/data/catalog";
import { ELASTIC_LENGTHS, FABRIC_LENGTHS, formatMeter, orderTotalCents, salesLengths, salesUnits, stepLength, unitMeters } from "@/lib/material-units";

const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

it("Bänder & Gummis have only the fixed elastic lengths", () => {
  expect(salesLengths(byId("ubg-18"))).toEqual([0.6, 1.2, 2.8, 5]);
  expect(salesLengths(byId("chan-10"))).toEqual(ELASTIC_LENGTHS);
});

it("Stoffe have only the fixed fabric lengths", () => {
  expect(salesLengths(byId("lace-florale"))).toEqual([0.5, 1, 2, 5]);
  expect(salesLengths(byId("cup-futter"))).toEqual(FABRIC_LENGTHS);
});

it("pieces, pairs and rolls stay free of fixed lengths", () => {
  expect(salesLengths(byId("hook-2"))).toBeUndefined();
  expect(salesLengths(byId("wire-std"))).toBeUndefined();
  expect(salesLengths(byId("acc-thread"))).toBeUndefined();
  expect(salesLengths(byId("pat-rose"))).toBeUndefined();
});

it("converts meters to sales units without float drift", () => {
  expect(salesUnits(0.5, "10 cm")).toBe(5);
  expect(salesUnits(2, "10 cm")).toBe(20);
  expect(salesUnits(0.6, "1 m")).toBe(0.6);
});

it("prices the current selection at the buy button", () => {
  expect(orderTotalCents(byId("pat-rose"), { quantity: 1 })).toBe(1490);
  expect(orderTotalCents(byId("hook-2"), { quantity: 3 })).toBe(450);
  expect(orderTotalCents(byId("lace-florale"), { length: 0.5 })).toBe(1950);
  expect(orderTotalCents(byId("ubg-18"), { length: 1.2 })).toBe(144);
});

it("parses meters per sales unit and rejects piece units", () => {
  expect(unitMeters("10 cm")).toBe(0.1);
  expect(unitMeters("1 m")).toBe(1);
  expect(unitMeters("Stück")).toBeUndefined();
});

it("formats meter lengths in German", () => {
  expect(formatMeter(0.6)).toBe("0,6 m");
  expect(formatMeter(1.2)).toBe("1,2 m");
  expect(formatMeter(2.8)).toBe("2,8 m");
  expect(formatMeter(5)).toBe("5 m");
  expect(formatMeter(0.5)).toBe("0,5 m");
});

it("steps between fixed lengths only", () => {
  expect(stepLength(2, ELASTIC_LENGTHS, 1)).toBe(2.8);
  expect(stepLength(2, ELASTIC_LENGTHS, -1)).toBe(1.2);
  expect(stepLength(0.6, ELASTIC_LENGTHS, -1)).toBeUndefined();
  expect(stepLength(5, ELASTIC_LENGTHS, 1)).toBeUndefined();
  expect(stepLength(0.3, FABRIC_LENGTHS, 1)).toBe(0.5);
});
