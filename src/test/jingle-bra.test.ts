import { describe, expect, it } from "vitest";
import { JINGLE_BRA, JINGLE_DOORS, publicDoorContent } from "@/data/jingle-bra";

describe("Jingle Bra", () => {
  it("costs 249 €", () => expect(JINGLE_BRA.price).toBe(249));
  it("has 24 doors", () => expect(JINGLE_DOORS.map((d) => d.day)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1)));
  it("offers exactly three colours", () => expect(JINGLE_BRA.colors.map((c) => c.name)).toEqual(["Bordeaux", "Mitternachtsblau", "Tannengrün"]));
  it("only teases doors 6 and 24", () => {
    expect(JINGLE_DOORS.filter((d) => d.special).map((d) => d.day)).toEqual([6, 24]);
    expect(publicDoorContent(JINGLE_DOORS[5]!)).not.toContain("Label");
    expect(publicDoorContent(JINGLE_DOORS[23]!)).not.toContain("Wäschesack");
  });
  it("finishes the panty (day 10) before starting the bra (day 11)", () => {
    expect(JINGLE_DOORS[9]!.task).toContain("fertig");
    expect(JINGLE_DOORS[10]!.content).toBe("BH-Designblock");
  });
});
