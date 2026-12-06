import type { ColorId, PackageArticle } from "./types";

/**
 * Stoffpakete: benannte Sets aus einzelnen Materialien des Katalogs.
 * Die Mengen sind feste Verkaufslängen (Stoffe 0,5 m, Bänder & Gummis 0,6 m).
 * Namen und Mischung sind pflegbar – die Artikel bleiben einzeln erhältlich.
 */
export interface StoffpaketDefinition {
  id: string;
  name: string;
  description: string;
  /** enthaltene Einzelartikel; Meter bei Stoffen/Gummis, sonst Stückzahl */
  articles: PackageArticle[];
  /** eigene Farbangabe; sonst die Farben, die alle Artikel gemeinsam haben */
  colors?: ColorId[];
}

export const STOFFPAKETE: StoffpaketDefinition[] = [
  {
    id: "sunshine",
    name: "Stoffpaket Sunshine",
    description: "Lycra, elastische Spitze und Velourgummi im Set – die drei Materialien zusammen statt einzeln gesucht.",
    articles: [
      { productId: "lycra-matt", meters: 0.5 },
      { productId: "lace-florale", meters: 0.5 },
      { productId: "velour-10", meters: 0.6 },
    ],
  },
  {
    id: "candy-corner",
    name: "Stoffpaket Candy Corner",
    description: "Chantilly-Spitze, seidenglänzender Lycra und Wäschegummi mit Zierkante im Set.",
    articles: [
      { productId: "lace-chantilly", meters: 0.5 },
      { productId: "lycra-glanz", meters: 0.5 },
      { productId: "waesche-8", meters: 0.6 },
    ],
  },
  {
    id: "blue-lagune",
    name: "Stoffpaket Blue Lagune",
    description: "Seidenglänzender Lycra, Powernet soft und Trägergummi im Set.",
    articles: [
      { productId: "lycra-glanz", meters: 0.5 },
      { productId: "pn-soft", meters: 0.5 },
      { productId: "traeger-12", meters: 0.6 },
    ],
  },
  {
    id: "waldbaden",
    name: "Stoffpaket Waldbaden",
    description: "Rosenspitze, matter Lycra und Unterbrustgummi im Set.",
    articles: [
      { productId: "lace-rosen", meters: 0.5 },
      { productId: "lycra-matt", meters: 0.5 },
      { productId: "ubg-18", meters: 0.6 },
    ],
  },
];
