import { describe, expect, it } from "vitest";
import { getProject } from "@/data/projects";

describe("Jana's explicit project classification and processing rules", () => {
  it.each([
    ["bh-rose", 2, "Elastische Spitze, Powernet, Bügel"],
    ["bh-penelope", 3, "Spitze, fester Stoff, Bügel"],
    ["bh-liv", 1, "Elastische Spitze, ohne Bügel"],
    ["hoeschen-franziska", 1, "Spitze, Charmeuse"],
    ["hoeschen-hannah", 1, "Elastischer Stoff, Falzgummi"],
    ["body-cleo", 2, "Elastische Spitze, Powernet, Charmeuse"],
    ["body-wibke", 3, "Futterstoff, Powernet"],
    ["bikini-hannah-liv", 1, "Spitze, Bikinistoff, ohne Bügel"],
    ["bikini-rose-franziska", 2, "Spitze, Charmeuse"],
    ["bikini-rosalie-samantha", 3, "Bikinistoff, Wäschegummi"],
    ["badeanzug-eugenie", 3, "Badestoff, Powernet, Bügel"],
    ["badeanzug-michaela", 2, "Badestoff, Spitze, Powernet"],
    ["badeanzug-kora", 2, "Badestoff, Velourgummi, ohne Bügel"],
    ["set-hannah-liv", 1, "Elastische Spitze, elastischer Stoff, ohne Bügel"],
    ["set-sandra-samantha", 2, "Spitze, Stoff, Bügel"],
    ["set-lydia-leonie", 3, "Spitze, Stoff, Bügel"],
  ] as const)("%s has its supplied cup classification and materials", (slug, cupType, processing) => {
    const project = getProject(slug);
    expect(project?.cupType).toBe(cupType);
    expect(project?.processing).toBe(processing);
  });
});