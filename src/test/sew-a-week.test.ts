import { describe, expect, it } from "vitest";
import {
  CURRENT_EDITION,
  EVENINGS,
  MATERIALIERS,
  PHASES,
  confirmedTermine,
  registrationView,
} from "@/data/sew-a-week";

describe("SEW A WEEK Veranstaltungsmodell", () => {
  it("nennt die drei Kernbereiche in fester Reihenfolge", () => {
    expect(PHASES.map((p) => p.title)).toEqual(["Dein Körper", "Dein Schnitt", "Dein BH"]);
    expect(EVENINGS.map((e) => e.title)).toEqual(["Dein Körper", "Dein Schnitt", "Dein BH"]);
  });

  it("erfindet keine Termine, solange keine hinterlegt sind", () => {
    expect(CURRENT_EDITION.status).toBe("unknown");
    expect(confirmedTermine(CURRENT_EDITION)).toEqual([]);
    expect(CURRENT_EDITION.termine.every((t) => t.at === null)).toBe(true);
  });

  it("plant die nächste Runde für Januar bis Februar 2027 ohne erfundenen Tag", () => {
    expect(CURRENT_EDITION.startWindow).toEqual({ year: 2027, fromMonth: 1, toMonth: 2, label: "Ende Januar / Anfang Februar 2027" });
    expect(confirmedTermine(CURRENT_EDITION)).toEqual([]);
  });

  it("öffnet die Warteliste ohne die Live-Anmeldung vorzutäuschen", () => {
    expect(CURRENT_EDITION.waitlistOpen).toBe(true);
    expect(registrationView(CURRENT_EDITION).mode).toBe("warteliste");
  });

  it("setzt die Teilnahme auf 0 Euro", () => {
    expect(CURRENT_EDITION.participationCost).toBe(0);
  });

  it("macht einen Materialkauf nicht zur Voraussetzung", () => {
    expect(CURRENT_EDITION.materialPurchaseRequired).toBe(false);
  });

  it("zeichnet Theorie auf", () => {
    expect(CURRENT_EDITION.recording.theory).toBe(true);
  });

  it("zeichnet persönliche Fragen nicht auf", () => {
    expect(CURRENT_EDITION.recording.personalQuestions).toBe(false);
  });

  it("bietet bei unbekanntem Termin eine Warteliste statt einer Anmeldung", () => {
    const view = registrationView(CURRENT_EDITION);
    expect(view.mode).toBe("warteliste");
    expect(view.statusLabel).toBe("Nächster Termin noch nicht bekannt");
    expect(view.cta).toContain("Warteliste");
  });

  it("zeigt bei geöffneter Anmeldung das Anmeldeformular", () => {
    const view = registrationView({ ...CURRENT_EDITION, status: "open" });
    expect(view.mode).toBe("anmeldung");
    expect(view.cta).toContain("dabei");
    expect(registrationView({ ...CURRENT_EDITION, status: "closed" }).mode).toBe("warteliste");
  });

  it("weist in den Materialkarten bewusst keine Preise aus", () => {
    for (const m of MATERIALIERS) {
      expect("price" in m).toBe(false);
    }
  });

  it("näht gemeinsam den BH Rose", () => {
    expect(CURRENT_EDITION.projectName).toBe("Rose");
    expect(CURRENT_EDITION.projectSlug).toBe("bh-rose");
  });

  it("verspricht keinen fertigen BH nach drei Terminen", () => {
    const abend3 = EVENINGS.find((e) => e.no === 3);
    expect(abend3?.transparency ?? "").toContain("in deinem Tempo");
  });
});
