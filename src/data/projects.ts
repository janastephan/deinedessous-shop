import roseHero from "@/assets/rose-hero.jpg";
import roseMaterials from "@/assets/rose-materials.jpg";
import roseSewing from "@/assets/rose-sewing.jpg";
import setBlack from "@/assets/set-black.jpg";
import setBordeaux from "@/assets/set-hannah-bordeaux.jpg";
import setBlau from "@/assets/set-hannah-blau.jpg";
import setBraun from "@/assets/set-hannah-braun.jpg";
import setCreme from "@/assets/set-hannah-creme.jpg";
import setGelb from "@/assets/set-hannah-gelb.jpg";
import setGruen from "@/assets/set-hannah-gruen.jpg";
import setHellblau from "@/assets/set-hannah-hellblau.jpg";
import setHellgruen from "@/assets/set-hannah-hellgruen.jpg";
import setLila from "@/assets/set-hannah-lila.jpg";
import setRot from "@/assets/set-hannah-rot.jpg";
import setWeiss from "@/assets/set-hannah-weiss.jpg";
import pantyCream from "@/assets/panty-cream.jpg";
import bodyHero from "@/assets/body-hero.jpg";
import bodyHero2 from "@/assets/body-hero-2.jpg";
import bikiniHero from "@/assets/bikini-hero.jpg";
import bikiniHero2 from "@/assets/bikini-hero-2.jpg";
import badeanzugHero from "@/assets/badeanzug-hero.jpg";
import badeanzugHero2 from "@/assets/badeanzug-hero-2.jpg";
import type { BomLine, ColorId, PatternPart, Project } from "./types";
import { projectOptions } from "./project-options";
import { heroColorsFor } from "./hero-colors";

const SIZES: Record<number, string> = {
  1: "Gruppe 1 · 65A–70C",
  2: "Gruppe 2 · 70D–75E",
  3: "Gruppe 3 · 80B–85D",
  4: "Gruppe 4 · 85E–90F",
  5: "Gruppe 5 · 95D–100G",
};
export const SIZE_GROUPS = SIZES;
const ALL: ColorId[] = ["schwarz", "weiss", "creme", "gelb", "rot", "bordeaux", "blau", "hellblau", "gruen", "hellgruen", "lila", "braun"];
const q = ([a, b, c, d, e]: [number, number, number, number, number]) => ({ 1: a, 2: b, 3: c, 4: d, 5: e });

/** DEMO bill of materials — quantities in sales units, to be replaced by real BOMs (Pickware). */
const braBom = (pattern: string): BomLine[] => [
  { slot: "pattern", label: "Schnittmuster", defaultProductId: pattern, qtyBySize: q([1, 1, 1, 1, 1]), alternatives: [] },
  { slot: "lace", label: "Elastische Spitze", defaultProductId: "lace-florale", qtyBySize: q([3, 3, 4, 4, 5]), alternatives: ["lace-chantilly", "lace-grafik", "lace-rosen"] },
  { slot: "lycra", label: "Lycra", defaultProductId: "lycra-matt", qtyBySize: q([2, 2, 3, 3, 3]), alternatives: ["lycra-glanz"] },
  { slot: "cup", label: "Körbchenfutter", defaultProductId: "cup-futter", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: ["cup-sheer"] },
  { slot: "powernet", label: "Powernet", defaultProductId: "pn-soft", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: ["pn-fest"] },
  { slot: "ubg", label: "Unterbrustgummi", defaultProductId: "ubg-18", qtyBySize: q([1, 1, 1, 2, 2]), alternatives: ["ubg-25"] },
  { slot: "velour", label: "Velourgummi", defaultProductId: "velour-10", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: [] },
  { slot: "straps", label: "Trägergummi", defaultProductId: "traeger-12", qtyBySize: q([1, 1, 1, 2, 2]), alternatives: ["traeger-15"] },
  { slot: "hook", label: "BH-Verschluss", defaultProductId: "hook-2", qtyBySize: q([1, 1, 1, 1, 1]), alternatives: ["hook-3"] },
  { slot: "rings", label: "Ringe und Schieber", defaultProductId: "rings-set", qtyBySize: q([1, 1, 1, 1, 1]), alternatives: ["rings-gold"] },
  { slot: "wires", label: "BH-Bügel", defaultProductId: "wire-std", qtyBySize: q([1, 1, 1, 1, 1]), alternatives: ["wire-flex"] },
  { slot: "channel", label: "Bügelband", defaultProductId: "chan-10", qtyBySize: q([1, 1, 1, 1, 1]), alternatives: [] },
];

const pantyBom = (pattern: string): BomLine[] => [
  { slot: "pattern", label: "Schnittmuster", defaultProductId: pattern, qtyBySize: q([1, 1, 1, 1, 1]), alternatives: [] },
  { slot: "lace", label: "Elastische Spitze", defaultProductId: "lace-florale", qtyBySize: q([2, 2, 3, 3, 3]), alternatives: ["lace-chantilly", "lace-grafik", "lace-rosen"] },
  { slot: "charm", label: "Charmeuse", defaultProductId: "charm-classic", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: [] },
  { slot: "elastic", label: "Wäschegummi", defaultProductId: "waesche-8", qtyBySize: q([2, 2, 2, 2, 3]), alternatives: ["falz-15"] },
];

/** DEMO bill of materials for a body or one-piece: bra lines plus a brief bottom. */
const bodyBom = (pattern: string): BomLine[] => [
  ...braBom(pattern),
  { slot: "charm", label: "Charmeuse (Futter und Zwickel)", defaultProductId: "charm-classic", qtyBySize: q([2, 2, 3, 3, 3]), alternatives: [] },
  { slot: "elastic", label: "Wäschegummi (Beinausschnitt)", defaultProductId: "waesche-8", qtyBySize: q([2, 2, 3, 3, 3]), alternatives: ["falz-15"] },
];

/** DEMO bill of materials for a bikini: top without cup padding plus a brief bottom — two real patterns. */
const bikiniBom = (pattern: string, pattern2: string): BomLine[] => [
  ...braBom(pattern).filter((l) => l.slot !== "cup").map((l) => ({ ...l, part: "top" as const })),
  { slot: "pattern2", label: "Schnittmuster Bikiniunterteil", defaultProductId: pattern2, qtyBySize: q([1, 1, 1, 1, 1]), alternatives: [], part: "bottom" },
  { slot: "charm", label: "Charmeuse (Futter und Zwickel)", defaultProductId: "charm-classic", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: [], part: "bottom" },
  { slot: "elastic", label: "Wäschegummi (Beinausschnitt)", defaultProductId: "waesche-8", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: ["falz-15"], part: "bottom" },
];

/** DEMO bill of materials for a set: bra lines plus matching brief — two real patterns. */
const setBom = (pattern: string, pattern2: string): BomLine[] => [
  ...braBom(pattern).map((l) => ({ ...l, part: "top" as const })),
  { slot: "pattern2", label: "Schnittmuster Höschen", defaultProductId: pattern2, qtyBySize: q([1, 1, 1, 1, 1]), alternatives: [], part: "bottom" },
  { slot: "lace2", label: "Elastische Spitze (Höschen)", defaultProductId: "lace-florale", qtyBySize: q([2, 2, 3, 3, 3]), alternatives: ["lace-chantilly", "lace-grafik", "lace-rosen"], part: "bottom" },
  { slot: "charm", label: "Charmeuse (Höschen)", defaultProductId: "charm-classic", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: [], part: "bottom" },
  { slot: "elastic", label: "Wäschegummi (Höschen)", defaultProductId: "waesche-8", qtyBySize: q([2, 2, 2, 3, 3]), alternatives: ["falz-15"], part: "bottom" },
];

const braVariants = [
  { id: "wire", label: "Bügel", options: [
    { id: "mit", label: "Mit Bügel" },
    { id: "ohne", label: "Ohne Bügel", excludeSlots: ["wires", "channel"] },
  ] },
  { id: "strap", label: "Trägerbreite", options: [
    { id: "12", label: "12 mm" },
    { id: "15", label: "15 mm", slotDefaults: { straps: "traeger-15" } },
  ] },
  { id: "hook", label: "Verschlussbreite", options: [
    { id: "2", label: "2-reihig" },
    { id: "3", label: "3-reihig", slotDefaults: { hook: "hook-3" } },
  ] },
];

const base = {
  sizeGroups: [1, 2, 3, 4, 5],
  sizeLabels: SIZES,
  colors: ALL,
};

export const PROJECTS: Project[] = ([
  {
    ...base,
    cupType: 2, processing: "Elastische Spitze, Powernet, Bügel",
    slug: "bh-rose", type: "bh", name: "Rose", title: "BH Rose",
    tagline: "Nähe deinen BH Rose – genau so, wie du ihn haben möchtest.",
    description: "Hier findest du dein Schnittmuster, alle passenden Materialien und alles, was du brauchst, um deinen BH selbst zu nähen. Wir haben bereits alles für dich zusammengestellt. Du entscheidest, was du benötigst und was du schon zu Hause hast.",
    cutDescription: "Klassischer Bügel-BH mit zweiteiligen Spitzencups, schmalem Steg und verstellbaren Trägern. Die elastische Spitze schmiegt sich weich an, das Powernet-Rückenteil gibt sicheren Halt.",
    difficulty: 2, difficultyLabel: "Fortgeschritten – mit Begleitung machbar",
    difficultyNote: "Perfekt für deinen Einstieg mit der SEW A WEEK oder dem kostenlosen Projektkurs.",
    defaultColor: "bordeaux",
    images: [roseHero, roseSewing, roseMaterials],
    patternProductId: "pat-rose", courseProductId: "course-rose",
    wireSeries: 9,
    variants: braVariants, bom: braBom("pat-rose"), ready: true,
  },
  {
    ...base,
    cupType: 3, processing: "Spitze, fester Stoff, Bügel",
    slug: "bh-penelope", type: "bh", name: "Penelope", title: "BH Penelope",
    tagline: "Dreiteilige Cups, perfekter Halt – dein Penelope.",
    description: "Ein Vollschalen-BH für alle, die Halt und Eleganz verbinden möchten. Alle Materialien haben wir schon für dich zusammengestellt.",
    cutDescription: "Dreiteilige Cups mit Seitenstütze, ideal für größere Cups.",
    difficulty: 3, defaultColor: "schwarz",
    images: [setBlack, roseSewing], patternProductId: "pat-penelope", courseProductId: "course-penelope",
    wireSeries: 9,
    variants: braVariants.slice(1), bom: braBom("pat-penelope"), ready: false,
  },
  {
    ...base,
    cupType: 1, processing: "Elastische Spitze, ohne Bügel",
    slug: "bh-liv", type: "bh", name: "Liv", title: "Bralette Liv",
    tagline: "Leicht, weich, ohne Bügel – deine Liv.",
    description: "Ein Bralette für jeden Tag – perfekt für dein erstes Nähprojekt.",
    cutDescription: "Triangel-Bralette ohne Bügel mit Spitzenkante.",
    difficulty: 1, defaultColor: "schwarz",
    images: [setBlack], patternProductId: "pat-liv", courseProductId: "course-liv",
    variants: [], bom: braBom("pat-liv").filter((l) => !["wires", "channel", "cup"].includes(l.slot)), ready: false,
  },
  {
    ...base,
    cupType: 1, processing: "Spitze, Charmeuse",
    slug: "hoeschen-franziska", type: "hoeschen", name: "Franziska", title: "Höschen Franziska",
    tagline: "Dein Lieblingshöschen – aus deiner Lieblingsspitze.",
    description: "Ein klassisches Spitzenhöschen, das in einem Nachmittag fertig ist.",
    cutDescription: "Hüfthöschen mit Spitzenvorderteil und Charmeuse-Zwickel.",
    difficulty: 1, defaultColor: "creme",
    images: [pantyCream], patternProductId: "pat-franziska", courseProductId: "course-franziska",
    variants: [], bom: pantyBom("pat-franziska"), ready: false,
  },
  {
    ...base,
    cupType: 1, processing: "Elastischer Stoff, Falzgummi",
    slug: "hoeschen-hannah", type: "hoeschen", name: "Hannah", title: "Höschen Hannah",
    tagline: "Hoch geschnitten, ganz bequem – deine Hannah.",
    description: "Ein High-Waist-Höschen mit weicher Bundkante.",
    cutDescription: "High-Waist-Slip mit Falzgummi-Abschluss.",
    difficulty: 1, defaultColor: "schwarz",
    images: [pantyCream], patternProductId: "pat-hannah", courseProductId: "course-hannah",
    variants: [], bom: pantyBom("pat-hannah"), ready: false,
  },
  {
    ...base,
    cupType: 2, processing: "Elastische Spitze, Powernet, Charmeuse",
    slug: "body-cleo", type: "body", name: "Cleo", title: "Body Cleo",
    tagline: "Spitze vom Dekolleté bis zur Hüfte – dein Body Cleo.",
    description: "Ein Body mit Spitzencups und hohem Beinausschnitt. Schnittmuster und alle passenden Materialien haben wir schon für dich zusammengestellt.",
    cutDescription: "Einteiliger Body mit zweiteiligen Spitzencups, formendem Powernet-Vorderteil und angeschnittenem Höschen mit Charmeuse-Zwickel.",
    difficulty: 2, defaultColor: "bordeaux",
    images: [bodyHero, roseSewing], patternProductId: "pat-cleo", courseProductId: "course-cleo",
    variants: braVariants, bom: bodyBom("pat-cleo"), ready: false,
  },
  {
    ...base,
    cupType: 3, processing: "Futterstoff, Powernet",
    slug: "body-wibke", type: "body", name: "Wibke", title: "Body Wibke",
    tagline: "Mehr Halt, mehr Fläche – dein Body Wibke.",
    description: "Ein Body mit höher geschnittenem Ausschnitt und vollständig gefüttertem Vorderteil. Du entscheidest, was du schon zu Hause hast.",
    cutDescription: "Body mit hohem Ausschnitt, durchgehend gefüttertem Vorderteil, Seitenteilen aus Powernet und verstellbaren Trägern.",
    difficulty: 3, defaultColor: "schwarz",
    images: [bodyHero2, roseMaterials], patternProductId: "pat-wibke", courseProductId: "course-wibke",
    variants: braVariants, bom: bodyBom("pat-wibke"), ready: false,
  },
  {
    ...base,
    cupType: 1, processing: "Spitze, Bikinistoff, ohne Bügel",
    slug: "bikini-hannah-liv", type: "bikini", name: "Hannah + Liv", title: "Bikini Hannah + Liv",
    tagline: "Bralette und Höschen im Duo – dein Bikini Hannah + Liv.",
    description: "Ein Bikini für den Einstieg: das weiche Triangel-Oberteil Liv mit dem Hüfthöschen Hannah. Beide Schnittmuster und alle Materialien findest du hier.",
    cutDescription: "Triangel-Oberteil ohne Bügel mit weicher Spitzenkante, dazu ein Hüfthöschen mit elastischer Bundkante.",
    difficulty: 1, defaultColor: "creme",
    images: [bikiniHero, roseSewing], patternProductId: "pat-liv", courseProductId: "course-bikini-hannah-liv",
    patternParts: [
      { label: "Oberteil Liv", name: "Liv", patternProductId: "pat-liv" },
      { label: "Unterteil Hannah", name: "Hannah", patternProductId: "pat-hannah" },
    ] as [PatternPart, PatternPart],
    variants: braVariants, bom: bikiniBom("pat-liv", "pat-hannah"), ready: false,
  },
  {
    ...base,
    cupType: 2, processing: "Spitze, Charmeuse",
    slug: "bikini-rose-franziska", type: "bikini", name: "Rose + Franziska", title: "Bikini Rose + Franziska",
    tagline: "Spitzencups und Hüfthöschen – dein Bikini Rose + Franziska.",
    description: "Der Bikini aus zwei bekannten Schnitten: das Spitzencup-Oberteil Rose mit dem klassischen Hüfthöschen Franziska.",
    cutDescription: "Bikinioberteil mit zweiteiligen Spitzencups und Unterbrustgummi, kombiniert mit einem Hüfthöschen aus Spitze und Charmeuse-Zwickel.",
    difficulty: 2, defaultColor: "bordeaux",
    images: [bikiniHero2, roseMaterials], patternProductId: "pat-rose", courseProductId: "course-bikini-rose-franziska",
    patternParts: [
      { label: "Oberteil Rose", name: "Rose", patternProductId: "pat-rose" },
      { label: "Unterteil Franziska", name: "Franziska", patternProductId: "pat-franziska" },
    ] as [PatternPart, PatternPart],
    variants: braVariants, bom: bikiniBom("pat-rose", "pat-franziska"), ready: false,
  },
  {
    ...base,
    cupType: 3, processing: "Bikinistoff, Wäschegummi",
    slug: "bikini-rosalie-samantha", type: "bikini", name: "Rosalie & Samantha", title: "Bikini Rosalie & Samantha",
    tagline: "Breite Träger, sicherer Halt – dein Bikini Rosalie & Samantha.",
    description: "Ein Bikini mit etwas mehr Deckung: ein Oberteil mit dreiteiligen Cups und ein Slip mit hohem Beinausschnitt.",
    cutDescription: "Bikinioberteil mit dreiteiligen Cups und seitlichen Stützstreifen, dazu ein Slip mit hohem Beinausschnitt und Wäschegummi-Abschluss.",
    difficulty: 2, defaultColor: "blau",
    images: [bikiniHero, roseSewing], patternProductId: "pat-rosalie", courseProductId: "course-bikini-rosalie-samantha",
    patternParts: [
      { label: "Oberteil Rosalie", name: "Rosalie", patternProductId: "pat-rosalie" },
      { label: "Unterteil Samantha", name: "Samantha", patternProductId: "pat-samantha" },
    ] as [PatternPart, PatternPart],
    variants: braVariants, bom: bikiniBom("pat-rosalie", "pat-samantha"), ready: false,
  },
  {
    ...base,
    cupType: 3, processing: "Badestoff, Powernet, Bügel",
    slug: "badeanzug-eugenie", type: "badeanzug", name: "Eugenie", title: "Badeanzug Eugenie",
    tagline: "Ein Teil, das alles hält – dein Badeanzug Eugenie.",
    description: "Ein Badeanzug mit Bügeln und vollständig gefüttertem Vorderteil. Alle Materialien haben wir für dich zusammengestellt.",
    cutDescription: "Einteiliger Badeanzug mit Bügelcups, gefüttertem Vorderteil, Powernet-Seitenteilen und hohem Rückenausschnitt.",
    difficulty: 3, defaultColor: "schwarz",
    images: [badeanzugHero, roseMaterials], patternProductId: "pat-eugenie", courseProductId: "course-eugenie",
    variants: braVariants.slice(0, 2), bom: bodyBom("pat-eugenie"), ready: false,
  },
  {
    ...base,
    cupType: 2, processing: "Badestoff, Spitze, Powernet",
    slug: "badeanzug-michaela", type: "badeanzug", name: "Michaela", title: "Badeanzug Michaela",
    tagline: "Spitze am Ausschnitt – dein Badeanzug Michaela.",
    description: "Ein Badeanzug mit Spitzeneinsatz am Dekolleté und verstellbaren Trägern – perfekt für den ersten selbst genähten Einteiler.",
    cutDescription: "Badeanzug mit Spitzeneinsatz am Dekolleté, gefüttertem Cupbereich, Powernet-Seitenteilen und verstellbaren Trägern.",
    difficulty: 2, defaultColor: "bordeaux",
    images: [badeanzugHero2, roseSewing], patternProductId: "pat-michaela", courseProductId: "course-michaela",
    variants: braVariants.slice(0, 2), bom: bodyBom("pat-michaela"), ready: false,
  },
  {
    ...base,
    cupType: 2, processing: "Badestoff, Velourgummi, ohne Bügel",
    slug: "badeanzug-kora", type: "badeanzug", name: "Kora", title: "Badeanzug Kora",
    tagline: "Klare Linien, tiefer Ausschnitt – dein Badeanzug Kora.",
    description: "Ein Badeanzug ohne Bügel mit weichem Cupbereich und schmalem Abschluss – dein Projekt, wenn du schon einen BH genäht hast.",
    cutDescription: "Badeanzug ohne Bügel mit gefüttertem Cupbereich, tiefem Vorderteil und schmalem Velourgummi-Abschluss an Ausschnitt und Beinausschnitt.",
    difficulty: 2, defaultColor: "gruen",
    images: [badeanzugHero, roseMaterials], patternProductId: "pat-kora", courseProductId: "course-kora",
    variants: braVariants.slice(1, 2), bom: bodyBom("pat-kora").filter((l) => !["wires", "channel"].includes(l.slot)), ready: false,
  },
  {
    ...base,
    cupType: 1, processing: "Elastische Spitze, elastischer Stoff, ohne Bügel",
    slug: "set-hannah-liv", type: "set", name: "Hannah + Liv", title: "Set Hannah + Liv",
    tagline: "BH und Höschen im Partnerlook – dein Set Hannah + Liv.",
    description: "Das Einsteiger-Set: weiches Bralette Liv und bequemes Höschen Hannah, passend zusammengestellt.",
    cutDescription: "Das Bralette Liv und das Höschen Hannah sind aufeinander abgestimmt und lassen sich mit denselben Materialien nähen.",
    difficulty: 1, defaultColor: "creme",
    images: [setBlack, roseSewing],
    heroByColor: {
      schwarz: setBlack,
      weiss: setWeiss,
      creme: setCreme,
      gelb: setGelb,
      rot: setRot,
      bordeaux: setBordeaux,
      blau: setBlau,
      hellblau: setHellblau,
      gruen: setGruen,
      hellgruen: setHellgruen,
      lila: setLila,
      braun: setBraun,
    },
    patternProductId: "pat-liv", courseProductId: "course-set-hannah-liv",
    wireSeries: 17,
    patternParts: [
      { label: "BH Liv", name: "Liv", patternProductId: "pat-liv" },
      { label: "Höschen Hannah", name: "Hannah", patternProductId: "pat-hannah" },
    ] as [PatternPart, PatternPart],
    variants: braVariants, bom: setBom("pat-liv", "pat-hannah"), ready: false,
  },
  {
    ...base,
    cupType: 2, processing: "Spitze, Stoff, Bügel",
    slug: "set-sandra-samantha", type: "set", name: "Sandra + Samantha", title: "Set Sandra + Samantha",
    tagline: "BH und Höschen im Partnerlook – dein Set Sandra + Samantha.",
    description: "Ein Set aus BH Sandra und Höschen Samantha – gleiche Spitze, gleiche Farbe.",
    cutDescription: "Der BH Sandra und das Höschen Samantha sind aufeinander abgestimmt und lassen sich mit denselben Materialien nähen.",
    difficulty: 2, defaultColor: "bordeaux",
    images: [pantyCream, roseSewing], patternProductId: "pat-sandra", courseProductId: "course-set-sandra-samantha",
    patternParts: [
      { label: "BH Sandra", name: "Sandra", patternProductId: "pat-sandra" },
      { label: "Höschen Samantha", name: "Samantha", patternProductId: "pat-samantha" },
    ] as [PatternPart, PatternPart],
    variants: braVariants, bom: setBom("pat-sandra", "pat-samantha"), ready: false,
  },
  {
    ...base,
    cupType: 3, processing: "Spitze, Stoff, Bügel",
    slug: "set-lydia-leonie", type: "set", name: "Lydia + Leonie", title: "Set Lydia + Leonie",
    tagline: "BH und Höschen im Partnerlook – dein Set Lydia + Leonie.",
    description: "Das Set für Fortgeschrittene: BH Lydia mit Bügeln und Höschen Leonie aus Spitze.",
    cutDescription: "Der BH Lydia und das Höschen Leonie sind aufeinander abgestimmt und lassen sich mit denselben Materialien nähen.",
    difficulty: 3, defaultColor: "schwarz",
    images: [setBlack, roseSewing], patternProductId: "pat-lydia", courseProductId: "course-set-lydia-leonie",
    patternParts: [
      { label: "BH Lydia", name: "Lydia", patternProductId: "pat-lydia" },
      { label: "Höschen Leonie", name: "Leonie", patternProductId: "pat-leonie" },
    ] as [PatternPart, PatternPart],
    variants: braVariants, bom: setBom("pat-lydia", "pat-leonie"), ready: false,
  },
] satisfies Project[]).map((project) => {
  const hero = "heroByColor" in project ? project.heroByColor : heroColorsFor(project.images[0]);
  return { ...project, variants: projectOptions(project), ...(hero ? { heroByColor: hero } : {}) };
});

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
