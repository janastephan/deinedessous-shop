/**
 * Domain model — mirrors the future Shopify (catalog/cart) + Pickware (stock/BOM) split.
 * All data in src/data/*.ts is LOCAL DEMO DATA. No shop or ERP is connected yet.
 */

import type { CupType } from "./project-classifications";

export type ColorId =
  | "schwarz"
  | "weiss"
  | "creme"
  | "gelb"
  | "orange"
  | "rot"
  | "bordeaux"
  | "blau"
  | "hellblau"
  | "gruen"
  | "hellgruen"
  | "lila"
  | "pink"
  | "braun";

export type CategoryId =
  | "schnittmuster" | "stoffpakete" | "spitze" | "lycra" | "powernet" | "charmeuse" | "cupfutter" | "klebecharmeuse" | "laminat"
  | "unterbrustgummi" | "velourgummi" | "traegergummi" | "waeschegummi" | "falzgummi"
  | "verschluesse" | "ringe-schieber" | "schleifen" | "roeschen" | "charms" | "buegel" | "buegelband" | "zubehoer" | "kurs"
  | "serie-1" | "serie-2" | "serie-3" | "serie-4" | "serie-5" | "serie-6" | "serie-7" | "serie-8" | "serie-9" | "serie-10"
  | "serie-11" | "serie-12" | "serie-13" | "serie-14" | "serie-15" | "serie-16" | "serie-17" | "serie-18" | "serie-19";

export type StockStatus = "in_stock" | "low" | "out";

/** Ein Artikel in einem Stoffpaket: Meterangabe bei Stoffen/Gummis, sonst Stückzahl; `color` = die feste Farbe, die dieses Material im Paket hat. */
export interface PackageArticle { productId: string; meters?: number; qty?: number; color?: ColorId }

/** Single sellable article. Later: Shopify product/variant + Pickware article (shared stock). */
export interface Product {
  id: string; // future: Shopify product GID / Pickware article number
  name: string;
  category: CategoryId;
  /** price per sales unit, in cents */
  price: number;
  /** sales unit, e.g. "10 cm", "1 m", "Stück", "Paar" */
  unit: string;
  /** empty = colour neutral (patterns, needles…) */
  colors: ColorId[];
  /** Supplier colour codes per available colour; absent until real codes are supplied. */
  colorCodes?: Partial<Record<ColorId, string>>;
  closureRows?: number;
  /** size groups this article fits; undefined = all */
  sizeGroups?: number[];
  stock: StockStatus;
  description?: string;
  image?: string;
  /** Optional further product photos, shown as a gallery on the detail page. */
  gallery?: string[];
  digital?: boolean;
  /** product facts for the info window; undefined = "folgt" */
  composition?: string;
  stretch?: string;
  dimensions?: string;
  care?: string;
  video?: string;
  /** Stoffpaket: die enthaltenen Einzelartikel mit Menge; undefined = Einzelartikel */
  packageArticles?: PackageArticle[];
}

export interface VariantOption {
  id: string;
  label: string;
  /** slots removed when this option is chosen */
  excludeSlots?: string[];
  /** override default product of a slot */
  slotDefaults?: Record<string, string>;
}

export interface VariantField {
  id: string;
  label: string;
  visibleWhen?: { field: string; value: string };
  options: VariantOption[];
  /** Demo: recommended option per size group — preselected and labelled "Empfohlen für Gruppe X". */
  recommendedBySize?: Record<number, string>;
}

/** One line of a project's bill of materials (Stückliste). */
export interface BomLine {
  slot: string;
  label: string;
  defaultProductId: string;
  /** quantity in sales units per size group — DEMO DATA */
  qtyBySize: Record<number, number>;
  /** compatibility rule: which products may replace this slot */
  alternatives: string[];
  /** Sets & bikinis: which of the two parts this line belongs to. */
  part?: "top" | "bottom";
}

/** One of the two pattern parts of a set or bikini — each with its own size group. */
export interface PatternPart {
  label: string; // e.g. "BH Liv", "Höschen Hannah"
  name: string; // e.g. "Liv"
  patternProductId: string;
}

export interface Project {
  slug: string;
  type: "bh" | "hoeschen" | "body" | "bikini" | "badeanzug" | "korsage" | "set";
  name: string;
  title: string;
  tagline: string;
  description: string;
  cutDescription: string;
  cupType: CupType;
  processing: string;
  difficulty: 1 | 2 | 3;
  /** Optional finer label for the difficulty on the project page (demo: BH Rose). */
  difficultyLabel?: string;
  /** Short note shown under the difficulty on the project page. */
  difficultyNote?: string;
  sizeGroups: number[];
  sizeLabels: Record<number, string>;
  colors: ColorId[];
  defaultColor: ColorId;
  images: string[];
  /** Hero image per chosen colour; falls back to images[0] when a colour has no variant. */
  heroByColor?: Partial<Record<ColorId, string>>;
  patternProductId: string;
  /** Sets & bikinis: both pattern parts, each with its own size (size / size2). */
  patternParts?: [PatternPart, PatternPart];
  courseProductId?: string;
  /** Demo: underwire series shown in the wireSize field, e.g. 17 → "17.1", "17.2", … */
  wireSeries?: number;
  variants: VariantField[];
  bom: BomLine[];
  ready: boolean;
}

export interface CartLine {
  key: string;
  productId: string;
  name: string;
  color?: ColorId | undefined;
  qty: number;
  unit: string;
  unitPrice: number;
  projectSlug?: string | undefined;
  note?: string | undefined;
}
