import type { CategoryId } from "./types";

/**
 * Materialien-Gruppen für die Hauptnavigation. Jede Gruppe ist eine eigene
 * Übersichtsseite (/materialien/$group) mit Demo-Produkten, damit Material
 * auch ohne Projekt gekauft werden kann.
 */
export interface MaterialGroup {
  slug: string;
  label: string;
  intro: string;
  categories: CategoryId[];
  /** einzelne Demo-Produkte, die zusätzlich in die Gruppe gehören (z. B. Passbügelset) */
  extraProducts?: string[];
  /** einzelne Demo-Produkte, die ausgeschlossen bleiben (z. B. Passbügelset bei Werkzeug) */
  excludeProducts?: string[];
}

/** Gruppen, deren Übersichtsseite kombinierte Filter nach Farbe und Farbcode anbietet. */
export const COLOR_FILTER_GROUPS = ["spitze-stoffe", "verschluesse", "gummis-baender", "veredeln"];

export const MATERIAL_GROUPS: MaterialGroup[] = [
  {
    slug: "schnittmuster",
    label: "Schnittmuster",
    intro: "Alle Schnittmuster für deine Dessous-Projekte – vom ersten Höschen bis zum Bügel-BH.",
    categories: ["schnittmuster"],
  },
  {
    slug: "stoffpakete",
    label: "Stoffpakete",
    intro: "Alle Materialien für ein Projekt schon zusammengestellt – in den Mengen deiner Größe, ohne Schnittmuster.",
    categories: ["stoffpakete"],
  },
  {
    slug: "spitze-stoffe",
    label: "Spitze & Stoffe",
    intro: "Spitzen, Lycra, Powernet, Charmeuse, Klebecharmeuse, Laminat und Körbchenfutter – je nach Projekt und Lieblingsfarbe.",
    categories: ["spitze", "lycra", "powernet", "charmeuse", "klebecharmeuse", "laminat", "cupfutter"],
  },
  {
    slug: "gummis-baender",
    label: "Gummis & Bänder",
    intro: "Unterbrustgummi, Velourgummi, Trägergummi, Wäschegummi, Falzgummi und Bügelband in allen Breiten.",
    categories: ["unterbrustgummi", "velourgummi", "traegergummi", "waeschegummi", "falzgummi", "buegelband"],
  },
  {
    slug: "verschluesse",
    label: "Verschlüsse, Ringe & Schieber",
    intro: "BH-Verschlüsse in verschiedenen Reihen sowie Ringe und Schieber.",
    categories: ["verschluesse", "ringe-schieber"],
  },
  {
    slug: "veredeln",
    label: "Veredeln",
    intro: "Schleifen, Röschen und Charms für deine Dessous-Projekte.",
    categories: ["schleifen", "roeschen", "charms"],
  },
  {
    slug: "buegel-passbuegelsets",
    label: "Bügel & Passbügelsets",
    intro: "BH-Bügel der Serien 1–19 sowie Passbügelsets, um die passende Bügelgröße zu finden.",
    categories: [
      "buegel",
      "serie-1", "serie-2", "serie-3", "serie-4", "serie-5", "serie-6", "serie-7", "serie-8", "serie-9", "serie-10",
      "serie-11", "serie-12", "serie-13", "serie-14", "serie-15", "serie-16", "serie-17", "serie-18", "serie-19",
    ],
    extraProducts: ["acc-fit-wires"],
  },
  {
    slug: "werkzeug-zubehoer",
    label: "Werkzeug & Zubehör",
    intro: "Nähgarn, Stretch-Nadeln, Clips und das Maßnehmen-Kit für deine Nähprojekte.",
    categories: ["zubehoer"],
    excludeProducts: ["acc-fit-wires"],
  },
  {
    slug: "letzte-chance",
    label: "Letzte Chance",
    intro: "Hier findest du künftig die letzten verfügbaren Materialien. Aktuell sind noch keine Angebote hinterlegt.",
    categories: [],
  },
];

export const getMaterialGroup = (slug: string) => MATERIAL_GROUPS.find((g) => g.slug === slug);
