// Jingle Bra – BH-Adventskalender 2026. Central, maintainable product data.
// shopifyVariantId stays null until the Shopify product exists (not connected).

export type JingleColor = "bordeaux" | "mitternachtsblau" | "tannengruen";

export const JINGLE_BRA = {
  name: "Jingle Bra – BH-Adventskalender 2026",
  price: 249,
  start: "1. Dezember 2026",
  shopifyProductId: null as string | null,
  colors: [
    { id: "bordeaux", name: "Bordeaux", text: "Tief, elegant und ein bisschen verführerisch.", tone: "bg-xmas-bordeaux", shopifyVariantId: null },
    { id: "mitternachtsblau", name: "Mitternachtsblau", text: "Geheimnisvoll, edel und zeitlos schön.", tone: "bg-xmas-blue", shopifyVariantId: null },
    { id: "tannengruen", name: "Tannengrün", text: "Festlich, besonders und wunderschön elegant.", tone: "bg-xmas-green", shopifyVariantId: null },
  ] as { id: JingleColor; name: string; text: string; tone: string; shopifyVariantId: string | null }[],
  included: [
    "24 Adventskalender-Überraschungen",
    "Materialien für BH und Höschen",
    "Nähzubehör und Designblöcke",
    "Schnittmuster-Gutscheine",
    "Besondere Nikolaus- und Weihnachtsgeschenke",
    "Digitale Nähbegleitung",
  ],
};

export interface JingleDoor {
  day: number;
  content: string;
  task: string;
  special?: boolean;
  /** Shown on the sales page instead of the real content for surprise doors. */
  teaser?: string;
}

export const JINGLE_DOORS: JingleDoor[] = [
  { day: 1, content: "Höschen-Designblock", task: "Gestalte dein persönliches Höschen." },
  { day: 2, content: "Lineal", task: "Bereite dein Höschen-Schnittmuster vor." },
  { day: 3, content: "Bleistift", task: "Zeichne Anpassungen und Markierungen ein." },
  { day: 4, content: "Spitze fürs Höschen", task: "Schneide deine Spitzenteile zu." },
  { day: 5, content: "Lycra fürs Höschen", task: "Schneide die Lycra-Teile zu." },
  { day: 6, content: "Nikolaus-Special: Made by me Label", task: "Verleihe deinem selbstgenähten Höschen eine persönliche Note.", special: true, teaser: "Nikolaus-Special: eine kleine Überraschung, die dein Höschen ganz zu deinem macht." },
  { day: 7, content: "Zwickelfutter", task: "Nähe den Zwickel und verbinde die Höschen-Teile." },
  { day: 8, content: "Velourgummi Beinausschnitt", task: "Verarbeite die Beinausschnitte." },
  { day: 9, content: "Velourgummi Bund", task: "Nähe den Bund fertig." },
  { day: 10, content: "Schleifchen fürs Höschen", task: "Verziere dein Höschen. Dein erstes Projekt ist fertig!" },
  { day: 11, content: "BH-Designblock", task: "Plane und gestalte deinen persönlichen BH." },
  { day: 12, content: "Stecknadeln", task: "Bereite dein BH-Schnittmuster und den Zuschnitt vor." },
  { day: 13, content: "Spitze für den BH", task: "Schneide die Spitzenteile zu." },
  { day: 14, content: "Lycra für den BH", task: "Schneide die restlichen BH-Teile zu." },
  { day: 15, content: "Nähgarn", task: "Beginne mit den ersten BH-Nähten." },
  { day: 16, content: "Super-Stretch-Nähnadeln", task: "Nähe die Hauptteile deines BHs zusammen." },
  { day: 17, content: "Velourgummi Unterbrustband", task: "Verarbeite die Unterkante entsprechend deinem Schnittmuster." },
  { day: 18, content: "Velourgummi Achselausschnitt", task: "Verarbeite die Achselkanten." },
  { day: 19, content: "Dekolletégummi", task: "Verarbeite die obere BH-Kante." },
  { day: 20, content: "BH-Verschluss", task: "Nähe den Verschluss an." },
  { day: 21, content: "Trägerband", task: "Bereite deine BH-Träger vor." },
  { day: 22, content: "Goldene Ringe und Schieber", task: "Stelle deine verstellbaren Träger fertig." },
  { day: 23, content: "Schleifchen, BH-Schmuck und Auftrenner", task: "Verziere deinen BH und erledige die letzten Arbeitsschritte." },
  { day: 24, content: "Weihnachts-Special: BH-Wäschesack und Dessousbügel", task: "Präsentiere dein fertiges Dessous-Set und genieße dein selbstgenähtes Weihnachtsgeschenk.", special: true, teaser: "Weihnachts-Special: zwei Geschenke, mit denen du dein fertiges Set gebührend feierst." },
];

/** What the sales page may reveal for a door (surprises stay teased). */
export const publicDoorContent = (d: JingleDoor) => (d.special && d.teaser ? d.teaser : d.content);

export const JINGLE_CONTENTS = [
  { title: "Alles für dein Höschen", items: ["Spitze", "Lycra", "Velourgummi für Bund und Beinausschnitte", "Zwickelfutter", "Schleifchen", "Höschen-Designblock", "Gutschein für ein Höschen-Schnittmuster"] },
  { title: "Alles für deinen BH", items: ["Spitze", "Lycra", "Velourgummi für Unterbrust- und Achselbereich", "Dekolletégummi", "BH-Verschluss", "Trägerband", "Goldene Ringe und Schieber", "Schleifchen", "BH-Schmuck", "BH-Designblock", "Gutschein für ein BH-Schnittmuster"] },
  { title: "Kleine Helfer und große Überraschungen", items: ["Nähgarn", "Nähmaschinennadeln", "Stecknadeln", "Lineal", "Bleistift", "Auftrenner", "Made by me Label", "BH-Wäschesack", "Dessousbügel"] },
];

export const JINGLE_FAQ = [
  ["Muss ich bereits BHs genäht haben?", "Nein, aber du solltest deine Nähmaschine bereits bedienen können. Je nach Schnittmuster können die Anforderungen unterschiedlich sein."],
  ["Sind die Schnittmuster enthalten?", "Ja, Gutscheine für ein BH- und ein Höschen-Schnittmuster sind enthalten. Die Schnitte werden vor dem 1. Dezember ausgewählt und bereitgestellt."],
  ["Kann ich meine Farbe auswählen?", "Ja, du kannst zwischen Bordeaux, Mitternachtsblau und Tannengrün wählen."],
  ["Sind wirklich alle Materialien enthalten?", "Der Kalender enthält die vorgesehenen Stoffe und Kurzwaren. Je nach gewähltem Schnittmuster können zusätzliche Materialien benötigt werden."],
  ["Was passiert, wenn ich einen Tag verpasse?", "Du kannst die Schritte in deinem eigenen Tempo nachholen, sofern die digitalen Anleitungen entsprechend verfügbar sind."],
  ["Brauche ich eine besondere Nähmaschine?", "Eine normale Haushaltsnähmaschine mit geeigneten Stichen für elastische Materialien ist grundsätzlich ausreichend. Die genauen Anforderungen hängen vom Schnittmuster ab."],
  ["Wann startet der Adventskalender?", "Am 1. Dezember 2026."],
  ["Kann ich den Adventskalender verschenken?", "Ja, der Kalender eignet sich auch als Geschenk für nähbegeisterte Menschen."],
] as const;
