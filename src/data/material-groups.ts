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
  subgroups?: MaterialGroup[];
  /** einzelne Demo-Produkte, die zusätzlich in die Gruppe gehören (z. B. Passbügelset) */
  extraProducts?: string[];
  /** einzelne Demo-Produkte, die ausgeschlossen bleiben (z. B. Passbügelset bei Werkzeug) */
  excludeProducts?: string[];
}

export const MATERIAL_GROUPS: MaterialGroup[] = [
  {
    slug: "schnittmuster",
    label: "Schnittmuster",
    intro: "Alle Schnittmuster für deine Dessous-Projekte – vom ersten Höschen bis zum Bügel-BH.",
    categories: ["schnittmuster"],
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
    intro: "Unterbrustgummi, Velourgummi, Trägergummi, Wäschegummi und Falzgummi in allen Breiten.",
    categories: ["unterbrustgummi", "velourgummi", "traegergummi", "waeschegummi", "falzgummi"],
  },
  {
    slug: "verschluesse",
    label: "Verschlüsse, Ringe & Schieber",
    intro: "BH-Verschlüsse in verschiedenen Reihen sowie Ringe und Schieber.",
    categories: ["verschluesse", "ringe-schieber"],
  },
  {
    slug: "verzierung",
    label: "Verzierung",
    intro: "Schleifen, Röschen und Charms für deine Dessous-Projekte.",
    categories: ["schleifen", "roeschen", "charms"],
    subgroups: [
      { slug: "schleifen", label: "Schleifen", intro: "Schleifen für deine Dessous-Projekte.", categories: ["schleifen"] },
      { slug: "roeschen", label: "Röschen", intro: "Röschen für deine Dessous-Projekte.", categories: ["roeschen"] },
      { slug: "charms", label: "Charms", intro: "Charms für deine Dessous-Projekte.", categories: ["charms"] },
    ],
  },
  {
    slug: "buegel-passbuegelsets",
    label: "Bügel & Passbügelsets",
    intro: "BH-Bügel, Bügelband und Passbügelsets, um die passende Bügelgröße zu finden.",
    categories: ["buegel", "buegelband"],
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

export const getMaterialGroup = (slug: string) => MATERIAL_GROUPS.flatMap((g) => [g, ...(g.subgroups ?? [])]).find((g) => g.slug === slug);
