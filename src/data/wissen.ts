/** Wissenswelt articles. Categories drive the blog filter and the Wissenswelt menu; every article carries a picture. */
import messen from "@/assets/wissen-messen.jpg";
import schnittmuster from "@/assets/wissen-schnittmuster.jpg";
import zuschneiden from "@/assets/wissen-zuschneiden.jpg";
import naehmaschine from "@/assets/wissen-naehmaschine.jpg";
import material from "@/assets/wissen-material.jpg";
import passform from "@/assets/wissen-passform.jpg";
import fertig from "@/assets/wissen-fertig.jpg";
import bikini from "@/assets/wissen-bikini.jpg";

export const WISSEN_CATEGORIES = ["Kurse", "Passform", "Verarbeitung", "Materialwissen", "Schnittanpassung", "Sonstiges"] as const;
export type WissenCategory = (typeof WISSEN_CATEGORIES)[number];

/** A rendered article body block. Articles without a body keep the "Beitragstext folgt" placeholder. */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string }
  | { type: "links"; items: { label: string; to: string }[] };

export type Article = {
  slug: string; title: string; category: WissenCategory; image: string; imageAlt: string;
  body?: ArticleBlock[]; /** Optional full example text (marked as Beispiel on the page). */
  /** Optional editorial fields supplied by Jana; the page falls back to title/derived values. */
  h1?: string; seoTitle?: string; description?: string; readMinutes?: number; relatedSlugs?: string[];
};

type Bild = { src: string; alt: string };

const BILDER = {
  messen: { src: messen, alt: "Maßband, Notizbuch und ein Streifen roséfarbene Spitze auf hellem Leinen" },
  schnittmuster: { src: schnittmuster, alt: "Papierschnittteile für BH-Cups auf einem Holztisch mit Gewichten und Lineal" },
  zuschneiden: { src: zuschneiden, alt: "Bordeauxfarbener Satin und Spitze werden auf einer Schneidematte zugeschnitten" },
  naehmaschine: { src: naehmaschine, alt: "Eine Nähmaschine näht feine schwarze Spitze" },
  material: { src: material, alt: "Wäschematerialien: Spitze, Satin, Gummibänder, Träger und Verschlüsse" },
  passform: { src: passform, alt: "Ein BH in Arbeit an einer Schneiderpuppe, die Träger werden angepasst" },
  fertig: { src: fertig, alt: "Fertiges Wäscheset aus roséfarbener Spitze auf hellem Leinen" },
  bikini: { src: bikini, alt: "Badeanzugstoffe, Gummibänder und ein Papierschnittteil auf hellem Leinen" },
} satisfies Record<string, Bild>;

type BildSchluessel = keyof typeof BILDER;

/** Title keywords decide the picture; the first matching rule wins. */
const REGELN: [RegExp, BildSchluessel][] = [
  [/nach dem nähen/i, "fertig"],
  [/vermess|messe/i, "messen"],
  [/zuschneid/i, "zuschneiden"],
  [/schnittmuster|schnitt/i, "schnittmuster"],
  [/brauche ich/i, "material"],
  [/passform|passt|bügel|drückt/i, "passform"],
  [/nähe|stiche|nahtzugabe|vernäh|auftrenn|dehnungsformel/i, "naehmaschine"],
  [/lycra|spitze|velourgummi|schulterband|picot|paspel|trägerbreite/i, "material"],
  [/bikini|badeanzug/i, "bikini"],
];

/** Used only when no keyword matches: pictures rotate inside the category. */
const AUSWAHL: Record<WissenCategory, BildSchluessel[]> = {
  Kurse: ["messen", "schnittmuster", "zuschneiden", "naehmaschine", "material", "fertig"],
  Passform: ["passform", "messen", "fertig"],
  Verarbeitung: ["naehmaschine", "zuschneiden", "material"],
  Materialwissen: ["material", "fertig", "passform"],
  Schnittanpassung: ["schnittmuster", "passform"],
  Sonstiges: ["fertig", "material", "naehmaschine"],
};

let lauf = 0;
const bild = (title: string, category: WissenCategory): Bild => {
  for (const [re, key] of REGELN) if (re.test(title)) return BILDER[key];
  const pool = AUSWAHL[category];
  const key = pool[lauf++ % pool.length];
  return BILDER[key ?? "fertig"];
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const a = (title: string, category: WissenCategory): Article => {
  const b = bild(title, category);
  return { slug: slugify(title), title, category, image: b.src, imageAlt: b.alt };
};

export const FIRST_PROJECT_TYPES = [
  { id: "bh", label: "BH", mein: "meinen BH", fuer: "einen BH" },
  { id: "hoeschen", label: "Höschen", mein: "mein Höschen", fuer: "ein Höschen" },
  { id: "body", label: "Body", mein: "meinen Body", fuer: "einen Body" },
  { id: "bikini", label: "Bikini", mein: "meinen Bikini", fuer: "einen Bikini" },
  { id: "badeanzug", label: "Badeanzug", mein: "meinen Badeanzug", fuer: "einen Badeanzug" },
] as const;

export const firstProjectSteps = (t: (typeof FIRST_PROJECT_TYPES)[number]) => [
  `Wie vermesse ich mich für ${t.fuer}?`,
  `Was brauche ich für ${t.fuer}?`,
  `Welches Schnittmuster sollte ich für ${t.fuer} wählen?`,
  `Wie passe ich meinen ${t.label}-Schnitt an mich an?`,
  `Wie schneide ich die Teile für ${t.mein} zu?`,
  `Wie nähe ich ${t.mein}?`,
  `Wie geht es nach dem Nähen weiter? (${t.label})`,
].map((title) => a(title, "Kurse"));

export const TOPICS = [
  {
    id: "passform", label: "Passform", category: "Passform" as const,
    main: ["Wie vermesse ich mich richtig?", "Häufigste Passformprobleme", "Das richtige Schnittmuster finden", "Schritt für Schritt deinen Schnitt anpassen"],
    more: ["Richtig messen", "Warum 80B nicht immer 80B ist", "5 Zeichen, dass dein BH nicht passt", "Der Bügel drückt?"],
  },
  {
    id: "verarbeitung", label: "Verarbeitung", category: "Verarbeitung" as const,
    main: ["Diese Stiche braucht deine Maschine", "Richtig zuschneiden", "Nahtzugaben zurückschneiden", "Die Dehnungsformel"],
    more: ["Welche Trägerbreite wähle ich?", "Picot oder Paspel – was ist leichter zu vernähen?", "Auftrennen: der Trick"],
  },
  {
    id: "material", label: "Materialwissen", category: "Materialwissen" as const,
    main: ["Lycra erklärt", "Spitze erklärt", "Velourgummi erklärt", "Schulterband erklärt"],
    more: ["Unterschied Picot und Paspel", "Woran erkenne ich Velourgummi?"],
  },
].map((t) => ({ ...t, mainArticles: t.main.map((x) => a(x, t.category)), moreArticles: t.more.map((x) => a(x, t.category)) }));

/** Beispieltext (Jana: „Text muss nicht stimmen") für den ersten ausformulierten Blogbeitrag. */
const BEISPIEL_BIKINI_VERMESSEN: ArticleBlock[] = [
  { type: "note", text: "Beispieltext: Maße und Angaben sind Platzhalter und werden vor dem Livegang durch die echten Werte ersetzt." },
  { type: "p", text: "Ein gut sitzender Bikini beginnt nicht beim Stoff, sondern beim Maßband. Weil ein Bikini aus Oberteil und Unterteil besteht, vermisst du dich für beide Teile getrennt – fast so wie beim BH und beim Höschen. In diesem Beitrag zeige ich dir Schritt für Schritt, welche Maße du brauchst und wo sie hin gehören." },
  { type: "h2", text: "Das brauchst du zum Vermessen" },
  { type: "ul", items: [
    "Ein weiches Maßband (kein Zollstock, kein festes Band)",
    "Einen Spiegel oder eine zweite Person",
    "Ein gut sitzender, nicht gepolsterter BH – am besten ohne Bügel",
    "Etwas Wohlgefühl: Unterwäsche reicht, dicke Kleidung bitte ausziehen",
  ] },
  { type: "h2", text: "Schritt 1: Die Unterbrustweite (für das Oberteil)" },
  { type: "p", text: "Lege das Maßband straff, aber ohne einzuschneiden, direkt unter der Brust um den Oberkörper. Atme dabei ruhig aus. Das Maßband sollte gerade und auf einer Höhe liegen – frag am besten im Spiegel nach oder lass dir helfen. Der Wert in Zentimetern ist deine Unterbrustweite." },
  { type: "h2", text: "Schritt 2: Der Büstenumfang" },
  { type: "p", text: "Jetzt misst du an der stärksten Stelle der Brust, waagerecht um den Körper. Zieh dich dabei nicht zusammen und drücke das Band nicht flach – die Brust soll in ihrer natürlichen Form gemessen werden. Auch dieser Wert ist eine gerade Zahl in Zentimetern." },
  { type: "h2", text: "Schritt 3: Deine Cup-Größe berechnen" },
  { type: "p", text: "Ziehe die Unterbrustweite vom Büstenumfang ab. Die Differenz ergibt deine Cup-Größe – als Beispiel: 12 cm Differenz ergeben Cup B, 15 cm ergeben Cup C. Die genaue Tabelle dazu findest du im Beitrag „So findest du deine Größe“." },
  { type: "note", text: "Wichtig: Cups sind relativ zur Unterbrustweite. Ein 75B und ein 80B sind nicht dieselbe Brust – deshalb immer beide Maße zusammen betrachten." },
  { type: "h2", text: "Schritt 4: Hüftumfang (für das Unterteil)" },
  { type: "p", text: "Für das Bikinihöschen misst du den größten Umfang über Hüfte und Gesäß. Das Maßband bleibt wieder waagerecht und darf sanft anliegen. Diese Zahl bestimmt die Bundgröße deines Unterteils." },
  { type: "h2", text: "Meine besten Mess-Tipps" },
  { type: "ul", items: [
    "Misse am besten morgens – über den Tag verändern sich die Werte leicht.",
    "Jede Serie misst ein wenig anders: Notiere deine Werte und gleiche sie mit der Größentabelle des jeweiligen Schnittmusters ab.",
    "Zwischen BH und Bikinioberteil liegt der Unterschied nur im Material – die Maße selbst sind dieselben.",
    "Schreibe deine Maße auf und aktualisiere sie, wenn sich dein Körper verändert.",
  ] },
  { type: "p", text: "Wenn du deine Maße hast, kannst du direkt loslegen: Wähle dein Lieblingsprojekt, suche dir die passende Größe in der Tabelle des Schnittmusters – und nähe los." },
  { type: "links", items: [
    { label: "So findest du deine Größe – ausführliche Anleitung", to: "/mass-nehmen" },
    { label: "Alle Bikini Projekte ansehen", to: "/kategorie/bikini" },
    { label: "So nähst du Bikini – Schritt für Schritt", to: "/naeh-guide" },
  ] },
];

/** Beispieltext-Generator: füllt alle Beiträge ohne eigenen Text mit einem klar gekennzeichneten Muster. */
const TYP_LINKS: [RegExp, string, string][] = [
  [/badeanzug/i, "/kategorie/badeanzug", "Alle Badeanzug Projekte ansehen"],
  [/bikini/i, "/kategorie/bikini", "Alle Bikini Projekte ansehen"],
  [/body/i, "/kategorie/body", "Alle Body Projekte ansehen"],
  [/höschen/i, "/kategorie/hoeschen", "Alle Höschen Projekte ansehen"],
  [/bh|bügel|cup|schulterband|trägerbreite/i, "/kategorie/bh", "Alle BH Projekte ansehen"],
];
const TIPPS: Record<WissenCategory, string[]> = {
  Kurse: ["Lies die Anleitung einmal komplett durch, bevor du anfängst.", "Leg dir alle Materialien griffbereit auf den Tisch.", "Nimm dir Zeit – Wäsche näht sich am schönsten ohne Druck."],
  Passform: ["Notiere deine Maße und gleiche sie mit der Größentabelle ab.", "Mach lieber zuerst ein Probeteil aus günstigem Stoff.", "Kleine Änderungen am Schnitt wirken sich schnell stark aus."],
  Verarbeitung: ["Teste Stiche und Spannung immer erst an einem Stoffrest.", "Arbeite mit scharfer Schere und passenden Nadeln.", "Stecke lieber mit Klammern als mit Nadeln."],
  Materialwissen: ["Fühl das Material: Dehnung und Rückstellung zeigen die Qualität.", "Wasche Stoffe vor dem Zuschnitt so, wie du das fertige Teil pflegen willst.", "Kaufe lieber etwas mehr Material, dann bleibt Platz für Fehler."],
  Schnittanpassung: ["Notiere deine Maße und gleiche sie mit der Größentabelle ab.", "Mach lieber zuerst ein Probeteil aus günstigem Stoff."],
  Sonstiges: ["Sammle deine Lieblingsprojekte an einem Ort.", "Frag im Zweifel unseren Nähbuddy.", "Teile deine Ergebnisse mit der Community."],
};
const beispielText = (title: string, category: WissenCategory): ArticleBlock[] => {
  const typ = TYP_LINKS.find(([re]) => re.test(title));
  return [
    { type: "note", text: "Beispieltext: Inhalte und Angaben sind Platzhalter und werden vor dem Livegang durch den echten Beitrag ersetzt." },
    { type: "p", text: `„${title}“ – diese Frage stellen sich viele, die zum ersten Mal Wäsche nähen. In diesem Beitrag bekommst du einen kurzen Überblick und Schritt für Schritt Orientierung.` },
    { type: "h2", text: "Das Wichtigste vorab" },
    { type: "p", text: "Hier steht später eine kurze Einführung in das Thema. Sie erklärt, warum es wichtig ist und was du am Ende des Beitrags können wirst." },
    { type: "h2", text: "Schritt für Schritt" },
    { type: "ul", items: ["Schritt 1: Hier folgt die erste Erklärung.", "Schritt 2: Hier folgt der nächste Arbeitsschritt.", "Schritt 3: Hier folgt das Ergebnis, worauf du achten solltest."] },
    { type: "h2", text: "Meine besten Tipps" },
    { type: "ul", items: TIPPS[category] },
    { type: "p", text: "Wenn du bereit bist, wähle dein Lieblingsprojekt und leg los. Bei Fragen hilft dir unser Nähbuddy gern weiter." },
    { type: "links", items: [
      ...(typ ? [{ label: typ[2], to: typ[1] }] : [{ label: "Alle Projekte entdecken", to: "/projekte" }]),
      { label: "So nähst du – Anleitungen", to: "/naeh-guide" },
      { label: "Nähbuddy fragen", to: "/naehbuddy" },
    ] },
  ];
};

const TEXT_FOLGT: ArticleBlock = { type: "note", text: "Text folgt – wird wörtlich aus Janas Vorlage übernommen." };
const kapitel = (titles: string[]): ArticleBlock[] => [TEXT_FOLGT, ...titles.flatMap((t): ArticleBlock[] => [{ type: "h2", text: t }, TEXT_FOLGT])];

/** Redaktionelle Angaben von Jana; Fließtexte stehen noch aus. */
const REDAKTION: Record<string, Partial<Article>> = {
  "lycra-erklaert": {
    h1: "lycra erklärt: warum dein bh dehnbar ist und trotzdem hält",
    seoTitle: "Lycra erklärt: Was ist Elastan und wie pflegst du es?",
    description: "Lycra, Elastan, Spandex: Was steckt dahinter? So erkennst du gute Dehnbarkeit in BHs und Slips und pflegst sie richtig, damit sie lange sitzen.",
    readMinutes: 6,
    relatedSlugs: ["spitze-erklaert", "wie-vermesse-ich-mich-richtig"],
    body: kapitel(["was ist lycra eigentlich?", "wo steckt elastan in dessous?", "wie viel elastan ist gut?", "woran erkennst du gute qualität?", "so pflegst du elastan richtig", "wann ist der bh durch?"]),
  },
  "spitze-erklaert": {
    h1: "spitze erklärt: von zart bis edel, und wie sie lange schön bleibt",
    seoTitle: "Spitze erklärt: Arten, Qualität und richtige Pflege",
    description: "Chantilly, Leavers, Guipure oder Raschel? So erkennst du die Spitzenarten bei Dessous, woran du gute Qualität siehst und wie du sie sanft wäschst.",
    readMinutes: 7,
    relatedSlugs: ["lycra-erklaert", "wie-vermesse-ich-mich-richtig"],
    body: kapitel(["wie entsteht spitze?", "die wichtigsten spitzenarten", "woran erkennst du gute spitze?", "unter kleidung tragen", "so pflegst du spitze richtig", "typische fehler"]),
  },
};

export const ARTICLES: Article[] = [
  ...FIRST_PROJECT_TYPES.flatMap(firstProjectSteps),
  ...TOPICS.flatMap((t) => [...t.mainArticles, ...t.moreArticles]),
].map((x) =>
  x.slug === "wie-vermesse-ich-mich-fuer-einen-bikini"
    ? { ...x, body: BEISPIEL_BIKINI_VERMESSEN }
    : { ...x, body: beispielText(x.title, x.category), ...REDAKTION[x.slug] },
);

export const getArticle = (slug: string) => ARTICLES.find((x) => x.slug === slug);
export const filterArticles = (category?: string) =>
  category === "Schnittanpassung"
    ? ARTICLES.filter((x) => /schnitt.*anpass|passe.*schnitt/i.test(x.title))
    : category ? ARTICLES.filter((x) => x.category === category) : ARTICLES;

export type MenuEntry = {
  label: string;
  to: "/" | "/sew-a-week" | "/gutscheine" | "/projekte" | "/kategorie/$cat" | "/projekte/$slug" | "/materialien" | "/materialien/$group" | "/wissenswelt" | "/projektkurse" | "/mass-nehmen" | "/buegel" | "/wissen/$slug" | "/naeh-guide/$slug" | "/community" | "/events" | "/mein-club" | "/abbestellen" | "/abo";
  hash?: string;
  cat?: string; slug?: string; group?: string; category?: string;
  children?: MenuEntry[];
};

export const WISSEN_MENU: MenuEntry[] = [
  { label: "Alle Wissensartikel", to: "/wissenswelt" },
  { label: "Alle Projektkurse", to: "/projektkurse", children: [
    { label: "Sets", to: "/projektkurse", category: "set" },
    { label: "BHs", to: "/projektkurse", category: "bh" },
    { label: "Höschen", to: "/projektkurse", category: "hoeschen" },
    { label: "Bodys", to: "/projektkurse", category: "body" },
    { label: "Bikinis", to: "/projektkurse", category: "bikini" },
    { label: "Badeanzüge", to: "/projektkurse", category: "badeanzug" },
  ] },
  { label: "Erste Schritte", to: "/wissenswelt", children: [
    { label: "Richtig Maß nehmen", to: "/mass-nehmen" },
    { label: "Das richtige Schnittmuster wählen", to: "/wissen/$slug", slug: "das-richtige-schnittmuster-finden" },
    { label: "Den richtigen Bügel wählen", to: "/buegel" },
    { label: "Kurs: Dein erstes Set nähen", to: "/naeh-guide/$slug", slug: "set" },
  ] },
  ...["Materialwissen", "Schnittanpassung", "Verarbeitung", "Passform"].map((category): MenuEntry => ({
    label: category, to: "/wissenswelt", category,
  })),
];
