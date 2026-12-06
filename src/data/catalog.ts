import type { CategoryId, ColorId, Product } from "./types";
import { stoffpaketeProdukte } from "@/lib/stoffpakete";

export const COLORS: { id: ColorId; label: string }[] = [
  { id: "schwarz", label: "Schwarz" },
  { id: "weiss", label: "Weiß" },
  { id: "creme", label: "Creme" },
  { id: "gelb", label: "Gelb" },
  { id: "orange", label: "Orange" },
  { id: "rot", label: "Rot" },
  { id: "bordeaux", label: "Bordeaux" },
  { id: "blau", label: "Blau" },
  { id: "hellblau", label: "Hellblau" },
  { id: "gruen", label: "Grün" },
  { id: "hellgruen", label: "Hellgrün" },
  { id: "lila", label: "Lila" },
  { id: "pink", label: "Pink" },
  { id: "braun", label: "Braun" },
];
export const colorLabel = (c?: ColorId) => COLORS.find((x) => x.id === c)?.label ?? "";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "schnittmuster", label: "Schnittmuster" },
  { id: "stoffpakete", label: "Stoffpakete" },
  { id: "spitze", label: "Spitze" },
  { id: "lycra", label: "Lycra" },
  { id: "powernet", label: "Powernet" },
  { id: "charmeuse", label: "Charmeuse" },
  { id: "cupfutter", label: "Körbchenfutter" },
  { id: "klebecharmeuse", label: "Klebecharmeuse" },
  { id: "laminat", label: "Laminat" },
  { id: "unterbrustgummi", label: "Unterbrustgummi" },
  { id: "velourgummi", label: "Velourgummi" },
  { id: "traegergummi", label: "Trägergummi" },
  { id: "waeschegummi", label: "Wäschegummi" },
  { id: "falzgummi", label: "Falzgummi" },
  { id: "verschluesse", label: "Verschlüsse" },
  { id: "ringe-schieber", label: "Ringe & Schieber" },
  { id: "schleifen", label: "Schleifen" },
  { id: "roeschen", label: "Röschen" },
  { id: "charms", label: "Charms" },
  { id: "buegel", label: "BH-Bügel" },
  { id: "buegelband", label: "Bügelband" },
  { id: "serie-1", label: "Serie 1" },
  { id: "serie-2", label: "Serie 2" },
  { id: "serie-3", label: "Serie 3" },
  { id: "serie-4", label: "Serie 4" },
  { id: "serie-5", label: "Serie 5" },
  { id: "serie-6", label: "Serie 6" },
  { id: "serie-7", label: "Serie 7" },
  { id: "serie-8", label: "Serie 8" },
  { id: "serie-9", label: "Serie 9" },
  { id: "serie-10", label: "Serie 10" },
  { id: "serie-11", label: "Serie 11" },
  { id: "serie-12", label: "Serie 12" },
  { id: "serie-13", label: "Serie 13" },
  { id: "serie-14", label: "Serie 14" },
  { id: "serie-15", label: "Serie 15" },
  { id: "serie-16", label: "Serie 16" },
  { id: "serie-17", label: "Serie 17" },
  { id: "serie-18", label: "Serie 18" },
  { id: "serie-19", label: "Serie 19" },
  { id: "zubehoer", label: "Zubehör" },
];
export const categoryLabel = (c: CategoryId) => CATEGORIES.find((x) => x.id === c)?.label ?? c;

const ALL: ColorId[] = COLORS.map((c) => c.id);

/** DEMO products & prices (cents). Replace with Shopify Storefront data later. */
const BASIS_PRODUKTE: Product[] = [
  // Patterns
  { id: "pat-rose", name: "Schnittmuster BH Rose", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true, description: "Bügel-BH mit Spitzencups, PDF + Papier" },
  { id: "pat-penelope", name: "Schnittmuster BH Penelope", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-liv", name: "Schnittmuster Bralette Liv", category: "schnittmuster", price: 1290, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-franziska", name: "Schnittmuster Höschen Franziska", category: "schnittmuster", price: 990, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-hannah", name: "Schnittmuster Höschen Hannah", category: "schnittmuster", price: 990, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-cleo", name: "Schnittmuster Body Cleo", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-wibke", name: "Schnittmuster Body Wibke", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-rosalie", name: "Schnittmuster BH Rosalie", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true, description: "Bikinioberteil mit dreiteiligen Cups" },
  { id: "pat-samantha", name: "Schnittmuster Höschen Samantha", category: "schnittmuster", price: 990, unit: "Stück", colors: [], stock: "in_stock", digital: true, description: "Bikiniunterteil / Höschen mit hohem Beinausschnitt" },
  { id: "pat-eugenie", name: "Schnittmuster Badeanzug Eugenie", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-michaela", name: "Schnittmuster Badeanzug Michaela", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-kora", name: "Schnittmuster Badeanzug Kora", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-sandra", name: "Schnittmuster BH Sandra", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-lydia", name: "Schnittmuster BH Lydia", category: "schnittmuster", price: 1490, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  { id: "pat-leonie", name: "Schnittmuster Höschen Leonie", category: "schnittmuster", price: 990, unit: "Stück", colors: [], stock: "in_stock", digital: true },
  // Lace
  { id: "lace-florale", name: "Elastische Spitze „Florale“, 22 cm", category: "spitze", price: 390, unit: "10 cm", colors: ALL, stock: "in_stock" },
  { id: "lace-chantilly", name: "Chantilly-Spitze mit Wimpernkante", category: "spitze", price: 520, unit: "10 cm", colors: ["schwarz", "weiss", "creme", "bordeaux"], stock: "low" },
  { id: "lace-grafik", name: "Grafische Spitze „Linea“", category: "spitze", price: 450, unit: "10 cm", colors: ["schwarz", "weiss", "bordeaux", "blau"], stock: "in_stock" },
  { id: "lace-rosen", name: "Rosenspitze, breit 30 cm", category: "spitze", price: 610, unit: "10 cm", colors: ["creme", "bordeaux", "gruen"], stock: "in_stock" },
  // Fabrics
  { id: "lycra-matt", name: "Lycra matt, 190 g/m²", category: "lycra", price: 250, unit: "10 cm", colors: ALL, stock: "in_stock" },
  { id: "lycra-glanz", name: "Lycra seidenglänzend", category: "lycra", price: 290, unit: "10 cm", colors: ["schwarz", "creme", "bordeaux", "blau"], stock: "in_stock" },
  { id: "cup-futter", name: "Körbchenfutter, formstabil", category: "cupfutter", price: 190, unit: "10 cm", colors: ["schwarz", "weiss", "creme"], stock: "in_stock" },
  { id: "cup-sheer", name: "Körbchenfutter transparent (Sheer)", category: "cupfutter", price: 230, unit: "10 cm", colors: ALL, stock: "in_stock" },
  { id: "pn-soft", name: "Powernet soft", category: "powernet", price: 160, unit: "10 cm", colors: ALL, stock: "in_stock" },
  { id: "pn-fest", name: "Powernet fest, für große Größen", category: "powernet", price: 210, unit: "10 cm", colors: ["schwarz", "weiss", "creme", "bordeaux"], stock: "in_stock" },
  { id: "charm-classic", name: "Charmeuse, weich fallend", category: "charmeuse", price: 220, unit: "10 cm", colors: ALL, stock: "in_stock" },
  // Elastics
  { id: "ubg-18", name: "Unterbrustgummi 18 mm, Plüschrücken", category: "unterbrustgummi", price: 120, unit: "1 m", colors: ALL, stock: "in_stock" },
  { id: "ubg-25", name: "Unterbrustgummi 25 mm, extra stabil", category: "unterbrustgummi", price: 160, unit: "1 m", colors: ["schwarz", "weiss", "creme", "bordeaux"], stock: "in_stock" },
  { id: "velour-10", name: "Velourgummi 10 mm, Picotkante", category: "velourgummi", price: 90, unit: "1 m", colors: ALL, stock: "in_stock" },
  { id: "traeger-12", name: "Trägergummi 12 mm, glänzend", category: "traegergummi", price: 110, unit: "1 m", colors: ALL, stock: "in_stock" },
  { id: "traeger-15", name: "Trägergummi 15 mm, glänzend", category: "traegergummi", price: 130, unit: "1 m", colors: ALL, stock: "in_stock" },
  { id: "waesche-8", name: "Wäschegummi 8 mm, Zierkante", category: "waeschegummi", price: 80, unit: "1 m", colors: ALL, stock: "in_stock" },
  { id: "falz-15", name: "Falzgummi 15 mm, matt", category: "falzgummi", price: 95, unit: "1 m", colors: ALL, stock: "low" },
  // Hardware
  { id: "hook-2", name: "BH-Verschluss 2-reihig", category: "verschluesse", closureRows: 2, price: 150, unit: "Stück", colors: ALL, sizeGroups: [1, 2, 3], stock: "in_stock" },
  { id: "hook-3", name: "BH-Verschluss 3-reihig", category: "verschluesse", closureRows: 3, price: 180, unit: "Stück", colors: ALL, sizeGroups: [2, 3, 4, 5], stock: "in_stock" },
  { id: "rings-set", name: "Ringe & Schieber, Metall lackiert (je 2)", category: "ringe-schieber", price: 180, unit: "Set", colors: ALL, stock: "in_stock" },
  { id: "rings-gold", name: "Ringe & Schieber, Gold", category: "ringe-schieber", price: 290, unit: "Set", colors: [], stock: "low" },
  { id: "wire-std", name: "BH-Bügel Standard", category: "buegel", price: 350, unit: "Paar", colors: [], stock: "in_stock" },
  { id: "wire-flex", name: "BH-Bügel Flex, extra flach", category: "buegel", price: 420, unit: "Paar", colors: [], sizeGroups: [1, 2, 3, 4], stock: "out" },
  { id: "chan-10", name: "Bügelband 10 mm, gepolstert", category: "buegelband", price: 140, unit: "1 m", colors: ALL, stock: "in_stock" },
  // Accessories
  { id: "acc-thread", name: "Passendes Nähgarn – 200 m", category: "zubehoer", price: 590, unit: "Rolle", colors: ALL, stock: "in_stock" },
  { id: "acc-needles", name: "Super-Stretch-Nähmaschinennadeln", category: "zubehoer", price: 490, unit: "Packung (5 Stk.)", colors: [], stock: "in_stock" },
  { id: "acc-pins", name: "Wäscheklammern-Clips (20 Stk.)", category: "zubehoer", price: 390, unit: "Packung", colors: [], stock: "in_stock" },
  { id: "acc-measure-kit", name: "Maßnehmen-Kit", category: "zubehoer", price: 990, unit: "Set", colors: [], stock: "in_stock", description: "Demo-Preis und Demo-Inhalt" },
  { id: "acc-fit-wires", name: "Passbügelset", category: "zubehoer", price: 1490, unit: "Set", colors: [], stock: "in_stock", description: "Demo-Preis und Demo-Inhalt" },
  // Courses (digital)
  { id: "course-rose", name: "Dein BH Rose Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-penelope", name: "Dein BH Penelope Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-liv", name: "Dein BH Liv Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-franziska", name: "Dein Höschen Franziska Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-hannah", name: "Dein Höschen Hannah Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-cleo", name: "Dein Body Cleo Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-wibke", name: "Dein Body Wibke Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-bikini-hannah-liv", name: "Dein Bikini Hannah + Liv Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-bikini-rose-franziska", name: "Dein Bikini Rose + Franziska Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-bikini-rosalie-samantha", name: "Dein Bikini Rosalie & Samantha Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-eugenie", name: "Dein Badeanzug Eugenie Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-michaela", name: "Dein Badeanzug Michaela Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-kora", name: "Dein Badeanzug Kora Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-set-hannah-liv", name: "Dein Set Hannah + Liv Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-set-sandra-samantha", name: "Dein Set Sandra + Samantha Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
  { id: "course-set-lydia-leonie", name: "Dein Set Lydia + Leonie Onlinekurs", category: "kurs", price: 0, unit: "Zugang", colors: [], stock: "in_stock", digital: true },
];

/** Beispielartikel plus die Stoffpakete, die sich aus den einzelnen Materialien ergeben. */
export const PRODUCTS: Product[] = [...BASIS_PRODUKTE, ...stoffpaketeProdukte(BASIS_PRODUKTE)];

export const getProduct = (id: string) => {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown product ${id}`);
  return p;
};
