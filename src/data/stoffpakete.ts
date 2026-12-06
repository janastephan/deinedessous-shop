import type { PackageArticle } from "./types";

/**
 * Stoffpakete: benannte Sets aus einzelnen Materialien des Katalogs.
 * Die Mengen sind feste Verkaufslängen (Stoffe 0,5 m, Bänder & Gummis 0,6 m).
 * Jedes Material hat die feste Farbe, die hier bei ihm steht – die Farbe wird
 * nicht aus dem Artikelnamen oder den weiteren Artikelfarben abgeleitet.
 */
export interface StoffpaketDefinition {
  id: string;
  name: string;
  description: string;
  /** enthaltene Einzelartikel; Meter bei Stoffen/Gummis, sonst Stückzahl */
  articles: PackageArticle[];
}

export const STOFFPAKETE: StoffpaketDefinition[] = [
  {
    id: "sunshine",
    name: "Stoffpaket Sunshine",
    description: "Gelber Lycra, orangene Spitze und Velourgummi im Set – die drei Materialien zusammen statt einzeln gesucht.",
    articles: [
      { productId: "lycra-matt", meters: 0.5, color: "gelb" },
      { productId: "lace-florale", meters: 0.5, color: "orange" },
      { productId: "velour-10", meters: 0.6, color: "gelb" },
    ],
  },
  {
    id: "candy-corner",
    name: "Stoffpaket Candy Corner",
    description: "Chantilly-Spitze, seidenglänzender Lycra und Wäschegummi mit Zierkante in Pink und Lila im Set.",
    articles: [
      { productId: "lace-chantilly", meters: 0.5, color: "pink" },
      { productId: "lycra-glanz", meters: 0.5, color: "lila" },
      { productId: "waesche-8", meters: 0.6, color: "pink" },
    ],
  },
  {
    id: "blue-lagune",
    name: "Stoffpaket Blue Lagune",
    description: "Seidenglänzender Lycra, Powernet soft und Trägergummi in Blau und Hellblau im Set.",
    articles: [
      { productId: "lycra-glanz", meters: 0.5, color: "blau" },
      { productId: "pn-soft", meters: 0.5, color: "hellblau" },
      { productId: "traeger-12", meters: 0.6, color: "blau" },
    ],
  },
  {
    id: "waldbaden",
    name: "Stoffpaket Waldbaden",
    description: "Rosenspitze, matter Lycra und Unterbrustgummi in zwei Grüntönen – hell und dunkel – im Set.",
    articles: [
      { productId: "lace-rosen", meters: 0.5, color: "hellgruen" },
      { productId: "lycra-matt", meters: 0.5, color: "gruen" },
      { productId: "ubg-18", meters: 0.6, color: "gruen" },
    ],
  },
];
