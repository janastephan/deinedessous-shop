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
  | { type: "links"; items: { label: string; to: string }[] }
  | { type: "ol"; items: string[] }
  | { type: "check"; items: string[] }
  | { type: "cards"; items: { title: string; text: string }[] }
  | { type: "info"; text: string };

export type Article = {
  slug: string; title: string; category: WissenCategory; image: string; imageAlt: string;
  body?: ArticleBlock[]; /** Optional full example text (marked as Beispiel on the page). */
  /** Optional editorial fields supplied by Jana; the page falls back to title/derived values. */
  h1?: string; seoTitle?: string; description?: string; readMinutes?: number; relatedSlugs?: string[];
  faq?: { q: string; a: string }[]; fazit?: string; pinTitle?: string; pinSubtitle?: string;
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

type B = ArticleBlock;
const p = (text: string): B => ({ type: "p", text });
const h = (text: string): B => ({ type: "h2", text });

/** Redaktionelle Texte von Jana, wörtlich übernommen; [Platzhalter] bleiben sichtbar. */
const REDAKTION: Record<string, Partial<Article>> = {
  "lycra-erklaert": {
    h1: "lycra erklärt: warum dein bh dehnbar ist und trotzdem hält",
    seoTitle: "Lycra erklärt: Was ist Elastan und wie pflegst du es?",
    description: "Lycra, Elastan, Spandex: Was steckt dahinter? So erkennst du gute Dehnbarkeit in BHs und Slips und pflegst sie richtig, damit sie lange sitzen.",
    readMinutes: 6,
    relatedSlugs: ["spitze-erklaert", "wie-vermesse-ich-mich-richtig"],
    pinTitle: "lycra erklärt: so bleibt dein bh in form",
    pinSubtitle: "was elastan kann · 7 pflegeregeln · wann er durch ist",
    body: [
      p("Du kennst das: Ein BH sitzt am ersten Tag perfekt und nach ein paar Monaten ist das Band ausgeleiert. Meistens liegt das an einem winzigen Bestandteil, den du auf dem Etikett leicht übersiehst: Elastan, oft Lycra genannt. Hier erfährst du, was das ist, wofür es gut ist und wie du es lange fit hältst."),
      { type: "ul", items: [
        "Lycra ist ein Markenname. Das Material dahinter heißt Elastan (in den USA: Spandex).",
        "Elastan dehnt sich stark und zieht sich danach wieder zusammen. Deshalb sitzen Bänder und Slips eng, ohne zu drücken.",
        "Es steckt nie allein im Stoff, sondern als kleiner Anteil in Mischungen mit Nylon, Polyester oder Baumwolle.",
        "Hitze, Weichspüler und Körperfett greifen die Fasern an. Mit der richtigen Pflege hält dein Set deutlich länger.",
      ] },
      h("was ist lycra eigentlich?"),
      p("Lycra ist der Handelsname für eine Elastanfaser, die ein Hersteller in den 1950er-Jahren entwickelt hat und die seit den 1960ern auf dem Markt ist. Ähnlich wie bei „Tempo“ und Taschentuch ist der Markenname im Alltag zum Begriff geworden. Auf dem Etikett steht deshalb meist „Elastan“. Nur wenn ein Hersteller die Marke lizenziert hat, darf er „Lycra“ dazuschreiben."),
      p("Elastan besteht aus extrem elastischen Fäden. Sie lassen sich um ein Vielfaches ihrer Länge dehnen und springen danach wieder in die Ausgangsform zurück. Das kann kein anderes gängiges Material in dieser Form."),
      h("wo steckt elastan in dessous?"),
      p("Fast überall, wo etwas mitgehen muss:"),
      { type: "cards", items: [
        { title: "Unterbrustband und Träger", text: "halten die Form, ohne einzuschneiden" },
        { title: "Cups und Futter", text: "passen sich der Brust an" },
        { title: "Spitze und Mesh", text: "machen Spitze weich und dehnbar statt steif" },
        { title: "Slips und Bodys", text: "liegen glatt an, ohne zu verrutschen" },
        { title: "Bralettes und Sport-BHs", text: "sind ohne Bügel komplett vom Stretch abhängig" },
      ] },
      h("wie viel elastan ist gut?"),
      p("Eine feste Zahl gibt es nicht, es kommt auf den Einsatz an. Bei Alltagsunterwäsche ist es meist ein kleiner einstelliger bis niedriger zweistelliger Prozentanteil, bei Sport-BHs und Shapewear eher mehr. [Eure Zahlen je Produktgruppe hier ergänzen.] Mehr Elastan heißt mehr Halt und Rückstellkraft, weniger heißt oft mehr Atmungsaktivität und ein natürlicheres Hautgefühl."),
      h("woran erkennst du gute qualität?"),
      { type: "check", items: [
        "Der Stoff springt nach dem Dehnen sofort zurück, ohne Wellen.",
        "Das Band fühlt sich weich an, nicht gummiartig oder kratzig.",
        "Die Nähte sind gleichmäßig und dehnen mit.",
        "Auf dem Etikett steht ein Elastan-Anteil, nicht nur „Stretch“.",
      ] },
      h("so pflegst du elastan richtig"),
      p("Elastan altert durch Wärme, Schweiß, Hautfette, Sonnencreme und Chemie. Diese Gewohnheiten helfen:"),
      { type: "ol", items: [
        "Kalt oder lauwarm waschen (laut Pflegeetikett, meist höchstens 30 °C).",
        "Kein Weichspüler. Er legt einen Film auf die Fasern und schwächt die Dehnung.",
        "Kein Trockner, keine Heizung. Besser flach oder auf der Leine trocknen.",
        "Nicht auswringen, sondern in ein Handtuch drücken.",
        "Keine Chlorbleiche.",
        "BHs abwechseln. Ein Set braucht nach dem Tragen etwa einen Tag Pause, damit sich die Fasern erholen.",
        "Verschlüsse schließen und ein Wäschenetz nutzen.",
      ] },
      h("wann ist der bh durch?"),
      { type: "info", text: "Wenn das Band auch auf dem engsten Häkchen locker sitzt, ist das Elastan müde. Bei regelmäßigem Tragen merken viele das nach einigen Monaten bis zu einem Jahr. Das ist ein Erfahrungswert und kein fester Wert. Messe dann neu nach (unser Größenrechner im Artikel „bh-größe messen“) und ersetze den BH." },
      { type: "links", items: [{ label: "Größenrechner", to: "/mass-nehmen" }] },
    ],
    faq: [
      { q: "Ist Lycra besser als Elastan?", a: "Chemisch ist es dasselbe Prinzip. Lycra ist die Markenfaser, Elastan der allgemeine Begriff. Entscheidend sind Qualität und Anteil." },
      { q: "Ist Elastan unangenehm auf der Haut?", a: "Reiner Elastan-Anteil im Stoff ist für die meisten unproblematisch. Hautreizungen kommen eher von Nähten, Färbungen oder Waschmittelresten. Bei bekannten Allergien ein Produkt mit Prüfsiegel wählen. [Eure Siegel nur nennen, wenn vorhanden.]" },
      { q: "Warum leiert mein BH-Band aus?", a: "Hitze, Weichspüler, Dauertragen und Alter. Siehe Pflege oben." },
      { q: "Darf ich Sport-BHs in die Maschine?", a: "Meist ja im Schonwaschgang bei niedriger Temperatur, aber immer nach Etikett." },
    ],
    fazit: "Elastan ist das unsichtbare Geheimnis hinter gutem Sitz. Mit kühlem Wasser, ohne Weichspüler und mit etwas Pause zwischen den Tragetagen hält es dein Lieblingsset deutlich länger. Und wenn das Band doch müde wird: neu messen, neu verlieben.",
  },
  "velourgummi-erklaert": {
    h1: "Velourgummi erklärt",
    seoTitle: "Velourgummi erklärt: Aufbau, Einsatz und Verarbeitung",
    description: "Was ist Velourgummi und wofür nutzt du es? Alles zu Aufbau, Einsatzbereichen und der Verarbeitung bei BH-Bändern und Slips, mit Tipps zum Nähen.",
    readMinutes: 6,
    relatedSlugs: ["woran-erkenne-ich-velourgummi", "schulterband-erklaert", "lycra-erklaert"],
    pinTitle: "Velourgummi erklärt",
    pinSubtitle: "Aufbau · Einsatz · richtig vernähen",
    body: [
      p("Du hältst ein Gummiband in der Hand: Die eine Seite ist glatt, die andere fühlt sich weich und samtig an. Das ist Velourgummi. Es sorgt dafür, dass Bänder auf der Haut angenehm liegen, statt zu scheuern. Hier erfährst du, wie es aufgebaut ist, wo du es einsetzt und wie du es sauber vernähst."),
      { type: "ul", items: [
        "Velourgummi ist ein elastisches Band mit einer weichen, aufgerauten Seite (Velours) und einer glatten Seite.",
        "Die weiche Seite liegt auf der Haut, die glatte Seite nach außen.",
        "Typische Einsatzbereiche: Unterbrustband, Beinabschlüsse bei Slips, Rückenband bei Bralettes.",
        "Verarbeitet wird es mit Zickzack- oder Dreifach-Zickzackstich und einer feinen Stretchnadel.",
      ] },
      h("Was ist Velourgummi?"),
      p("Velourgummi ist ein Wäschegummi mit zwei unterschiedlichen Seiten. Die Hautseite ist weich und samtig, die Außenseite glatt. Im Handel findest du es auch unter Namen wie Plüschgummi, Samtgummi oder Plush-Elastic. Die Bezeichnungen werden nicht einheitlich verwendet, achte deshalb auf die Beschreibung des Bandes. Meist besteht es aus Polyamid oder Polyester mit einem Anteil Elastan, damit es sich dehnt und wieder zusammenzieht. [Material und Anteile eures Velourgummis ergänzen.]"),
      h("Wofür verwendest du Velourgummi?"),
      { type: "check", items: [
        "Unterbrustband bei BHs: liegt weich an und schneidet weniger ein",
        "Beinabschlüsse bei Slips: sitzen angenehm an der Haut",
        "Rückenband bei Bralettes: gibt Halt ohne Druckstellen",
        "Taillenbund bei Slips und Shorts: bequem und flach",
      ] },
      p("Es eignet sich immer dort, wo das Band direkt auf der Haut liegt."),
      h("Welche Breite passt?"),
      p("Die passende Breite hängt vom Schnittmuster und vom Einsatz ab. Schmale Bänder wirken filigran, breite geben mehr Halt. Halte dich an die Angabe im Schnittmuster. [Eure Bandbreiten und die empfohlene Verwendung ergänzen.]"),
      h("So verarbeitest du Velourgummi"),
      { type: "ol", items: [
        "Schneide das Band mit einer scharfen Schere gerade ab.",
        "Lege die weiche Seite zur Haut, die glatte Seite nach außen.",
        "Stecke das Band mit Wonder Clips oder Nadeln an den Viertelpunkten fest, damit es sich gleichmäßig verteilt.",
        "Nähe mit Zickzack oder Dreifach-Zickzack und einer feinen Stretch- oder Microtex-Nadel (z. B. Stärke 70–80).",
        "Dehne das Band beim Nähen leicht und gleichmäßig mit, ohne zu ziehen.",
        "Bügle nur mit niedriger Stufe und einem Tuch dazwischen, sonst verliert die weiche Seite ihre Struktur.",
      ] },
      { type: "info", text: "Teste Stichart, Länge und Dehnung immer erst an einem Probestück." },
      h("Typische Fehler"),
      { type: "cards", items: [
        { title: "Das Band ist zu stark gedehnt eingenäht und wellt sich danach.", text: "Lösung: gleichmäßig und nur leicht dehnen." },
        { title: "Die weiche Seite liegt außen.", text: "Lösung: Velours immer zur Haut." },
        { title: "Die Nadel ist zu dick und hinterlässt Löcher.", text: "Lösung: feine Stretchnadel verwenden." },
      ] },
      h("Pflege"),
      p("Wasche Teile mit Velourgummi bei niedriger Temperatur und ohne Weichspüler, dazu im Wäschenetz. Nicht in den Trockner, am besten flach trocknen. Halte dich im Zweifel an die Angaben des Herstellers. Mehr zur Dehnbarkeit findest du in „Lycra erklärt“."),
      { type: "links", items: [{ label: "Lycra erklärt", to: "/wissen/lycra-erklaert" }] },
    ],
    faq: [
      { q: "Ist Velourgummi dasselbe wie Plüschgummi?", a: "Meist ja. Die Namen werden im Handel nicht einheitlich benutzt. Entscheidend ist, dass eine Seite weich und aufgeraut ist." },
      { q: "Welche Seite kommt auf die Haut?", a: "Die weiche Velours-Seite." },
      { q: "Kann ich Velourgummi auch für Träger nehmen?", a: "Dafür gibt es eigene Schulterbänder. Mehr dazu in „Schulterband erklärt“." },
      { q: "Wie erkenne ich echtes Velourgummi?", a: "Mit unserer Anleitung „Woran erkenne ich Velourgummi?“." },
    ],
    fazit: "Velourgummi macht den Unterschied zwischen einem Teil, das du gern trägst, und einem, das du abends gleich ausziehst. Wenn du die weiche Seite zur Haut legst, gleichmäßig nähst und ein Probestück machst, gelingen saubere Abschlüsse.",
  },
  "schulterband-erklaert": {
    h1: "Schulterband erklärt",
    seoTitle: "Schulterband erklärt: Arten, Breite und Verarbeitung",
    description: "Welches Schulterband passt zu deinem BH? Arten, Breiten, Zubehör wie Ringe und Schieber und die richtige Verarbeitung, Schritt für Schritt erklärt.",
    readMinutes: 6,
    relatedSlugs: ["velourgummi-erklaert", "unterschied-picot-und-paspel", "lycra-erklaert"],
    pinTitle: "Schulterband erklärt",
    pinSubtitle: "Arten · Breite · Ringe und Schieber",
    body: [
      p("Schulterbänder sehen unscheinbar aus, entscheiden aber mit, ob ein BH bequem sitzt. Sie müssen elastisch genug sein, um nicht einzuschneiden, und fest genug, um zu halten. Hier erfährst du, welche Arten es gibt, worauf du bei der Breite achtest und wie du sie sauber einnähst."),
      { type: "ul", items: [
        "Schulterband ist ein elastisches Band speziell für BH-Träger.",
        "Es gibt glatte, weiche und verzierte Varianten, oft mit passenden Ringen und Schiebern.",
        "Das Zubehör muss zur Bandbreite passen, sonst rutscht der Träger.",
        "Die Enden werden vorne am Cup und hinten am Rückenband mehrfach gesichert.",
      ] },
      h("Was ist Schulterband?"),
      p("Schulterband ist ein Gummiband, das für die Träger von BHs, Bralettes und Bodys gemacht ist. Es dehnt sich leicht, damit der Träger nachgibt und nicht in die Schulter schneidet. Meist besteht es aus Polyamid oder Polyester mit Elastan. [Material eures Schulterbands ergänzen.]"),
      h("Welche Arten gibt es?"),
      { type: "cards", items: [
        { title: "Glattes Schulterband", text: "schlicht, vielseitig, passt zu fast jedem Look" },
        { title: "Weiches Schulterband", text: "angenehm auf der Haut, gut für empfindliche Schultern" },
        { title: "Verziertes Schulterband", text: "mit Kante, Struktur oder Spitzenoptik für sichtbare Träger" },
        { title: "Schmales Schulterband", text: "filigran, für zarte Bralettes" },
        { title: "Breites Schulterband", text: "verteilt das Gewicht besser, gut bei größeren Cups" },
      ] },
      h("Welche Breite passt?"),
      p("Die Breite hängt von Optik und Halt ab. Schmale Träger wirken zarter, breite tragen mehr Gewicht. Das Schnittmuster gibt meist eine Breite vor, daran solltest du dich halten. [Eure Breiten und die Empfehlung je Cup-Größe ergänzen.]"),
      h("Ringe und Schieber: das Zubehör"),
      p("Zu jedem Schulterband gehört passendes Zubehör:"),
      { type: "ul", items: [
        "Ringe verbinden den Träger mit dem Cup oder dem Rückenband.",
        "Schieber machen den Träger verstellbar.",
      ] },
      p("Wichtig: Die Innenweite von Ring und Schieber muss zur Breite deines Schulterbands passen. Ist sie zu groß, rutscht der Träger, ist sie zu klein, passt das Band nicht durch. Metall- und Kunststoffzubehör gibt es in verschiedenen Ausführungen. [Euer Zubehör ergänzen.]"),
      h("So nähst du Schulterband ein"),
      { type: "ol", items: [
        "Schneide die Länge nach Schnittmuster zu und gib einige Zentimeter für die Verstellung dazu.",
        "Fädele das Band durch Schieber und Ring.",
        "Falte die Enden um und nähe sie mit Zickzack oder einem engen Kastenstich fest.",
        "Verriegle die Naht mehrfach, denn dort wirkt der meiste Zug.",
        "Nähe den Träger vorne am Cup und hinten am Rückenband an.",
        "Probiere die Länge am Körper an und stelle den Schieber passend ein.",
      ] },
      { type: "info", text: "Dieser Punkt wird am meisten belastet. Lieber eine Naht mehr als eine zu wenig." },
      h("Typische Fehler"),
      { type: "cards", items: [
        { title: "Das Zubehör passt nicht zur Bandbreite.", text: "Lösung: vor dem Nähen prüfen." },
        { title: "Die Naht am Ende reißt aus.", text: "Lösung: mehrfach verriegeln." },
        { title: "Der Träger ist zu kurz geschnitten.", text: "Lösung: genug Länge für die Verstellung einplanen." },
      ] },
    ],
    faq: [
      { q: "Brauche ich für Träger anderes Gummi als für das Unterbrustband?", a: "Ja, Träger brauchen ein eigenes Schulterband. Für das Unterbrustband nimmst du ein anderes Band, zum Beispiel Velourgummi." },
      { q: "Wie viel Zugabe brauche ich für die Verstellung?", a: "Das hängt vom Schnittmuster ab. Folge den Angaben dort." },
      { q: "Kann ich Träger später austauschen?", a: "Ja, wenn du die Träger nur an Ringen befestigt hast." },
      { q: "Wie wasche ich Träger?", a: "Schonend, in lauwarmem Wasser, ohne Weichspüler." },
    ],
    fazit: "Mit dem passenden Schulterband und dem richtigen Zubehör sitzt dein BH bequem und der Träger bleibt, wo er hingehört. Achte auf die Breite, sichere die Enden gründlich und probiere die Länge am Körper an.",
  },
  "unterschied-picot-und-paspel": {
    h1: "Unterschied Picot und Paspel",
    seoTitle: "Picot oder Paspel? Der Unterschied einfach erklärt",
    description: "Picotgummi mit kleinen Schlaufen oder Paspel mit glatter Kante? So unterscheidest du beide, siehst, wann welche Kante passt, und vermeidest Fehlkäufe.",
    readMinutes: 5,
    body: [
      p("Beim Einkauf von Gummibändern und Kanten tauchen zwei Begriffe oft auf: Picot und Paspel. Beide sorgen für einen schönen Abschluss, sehen aber ganz unterschiedlich aus. Hier siehst du, was dahintersteckt und wann du welche Kante nimmst."),
      { type: "ul", items: [
        "Picot ist eine Kante mit kleinen, dekorativen Schlaufen oder Zacken.",
        "Paspel ist ein schlichter, gerader Abschluss ohne Schlaufen.",
        "Picot wirkt verspielt, Paspel wirkt klar und ruhig.",
        "Die Begriffe werden im Handel nicht einheitlich verwendet. Achte deshalb auf Foto und Beschreibung.",
      ] },
      h("Was ist Picot?"),
      p("Picot bezeichnet eine Kante mit winzigen Schlaufen oder Zacken, die wie eine feine Spitze aussieht. Sie kommt bei Gummibändern oft an einer oder beiden Seiten vor. Picot macht Abschlüsse weich und verspielt und ist bei Dessous sehr beliebt. [Eure Picotbänder und Breiten ergänzen.]"),
      h("Was ist Paspel?"),
      p("Paspel steht hier für einen schlichten, geraden Abschluss ohne Schlaufen oder Zacken. Er wirkt klar und ruhig. Bitte prüfe diese Definition für euer Sortiment, denn „Paspel“ wird im Handel für unterschiedliche Einfassungen verwendet. [Eure Definition von Paspel ergänzen.]"),
      h("Picot und Paspel im Vergleich"),
      { type: "cards", items: [
        { title: "Aussehen", text: "Picot hat kleine Schlaufen, Paspel eine glatte Kante." },
        { title: "Wirkung", text: "Picot ist verspielt und romantisch, Paspel klar und minimalistisch." },
        { title: "Einsatz", text: "Picot an Beinabschlüssen und Bändern mit sichtbarer Kante, Paspel dort, wo es schlicht und glatt sein soll." },
        { title: "Sichtbarkeit unter Kleidung", text: "Eine glatte Kante trägt meist weniger auf als eine Kante mit Schlaufen." },
      ] },
      h("Wann nimmst du welche Kante?"),
      { type: "ul", items: [
        "Du magst romantische, verspielte Dessous: Picot",
        "Du möchtest einen schlichten, modernen Look: Paspel",
        "Das Teil soll unter enger Kleidung kaum auffallen: eher Paspel",
        "Du kombinierst es mit Spitze: Picot passt oft sehr gut dazu",
      ] },
      h("Verarbeitung"),
      p("Beide Varianten verarbeitest du ähnlich: mit Zickzack- oder Dreifach-Zickzackstich und einer feinen Stretchnadel. Bei Picot sollte die Naht so liegen, dass die Schlaufen frei bleiben und nicht eingenäht werden. Teste vorher an einem Probestück. Mehr zum Nähen von Gummi findest du in „Velourgummi erklärt“."),
      { type: "links", items: [{ label: "Velourgummi erklärt", to: "/wissen/velourgummi-erklaert" }] },
    ],
    faq: [
      { q: "Kann ich Picot und Paspel kombinieren?", a: "Ja, zum Beispiel Picot am Beinabschluss und Paspel am Taillenbund." },
      { q: "Ist Picot dehnbar?", a: "Das hängt vom Band ab. Achte auf den Elastan-Anteil in der Beschreibung." },
      { q: "Wie erkenne ich den Unterschied im Shop?", a: "Schau auf das Produktfoto der Kante und lies die Beschreibung." },
    ],
    fazit: "Picot steht für Verspieltheit, Paspel für Klarheit. Welche Kante besser passt, hängt vom Look ab, den du nähen willst. Wenn du unsicher bist, bestell ein kleines Stück zum Ausprobieren.",
    pinTitle: "Picot oder Paspel?",
    pinSubtitle: "Der Unterschied · wann welche Kante passt",
    relatedSlugs: ["velourgummi-erklaert", "spitze-erklaert", "schulterband-erklaert"],
  },
  "woran-erkenne-ich-velourgummi": {
    h1: "Woran erkenne ich Velourgummi?",
    seoTitle: "Velourgummi erkennen: So prüfst du es in 5 Schritten",
    description: "Du bist unsicher, ob ein Band Velourgummi ist? Mit fünf einfachen Tests erkennst du es und unterscheidest es von Flachgummi, Picot und Silikonband.",
    readMinutes: 4,
    body: [
      p("Im Laden oder Online sehen sich viele Gummibänder ähnlich. Auf dem Foto ist oft kaum zu erkennen, ob ein Band wirklich eine weiche Velours-Seite hat. Mit diesen fünf Tests findest du es in wenigen Minuten heraus."),
      { type: "ul", items: [
        "Velourgummi hat eine weiche, aufgeraute und eine glatte Seite.",
        "Du erkennst es mit Fühlen, Hinschauen und Dehnen.",
        "Verwechselt wird es oft mit glattem Flachgummi oder Bändern mit Silikon.",
        "Im Zweifel hilft ein kleines Musterstück.",
      ] },
      h("Test 1: Das Fühlen"),
      p("Streiche mit dem Finger über beide Seiten. Bei Velourgummi fühlt sich eine Seite weich und samtig an, die andere glatt. Sind beide Seiten gleich, ist es ein anderes Gummi."),
      h("Test 2: Das Hinschauen"),
      p("Halte das Band schräg ins Licht. Die Velours-Seite wirkt matt und leicht flauschig, die glatte Seite glänzt oder ist gleichmäßig. Die aufgeraute Seite erkennst du an den feinen Fasern."),
      h("Test 3: Das Dehnen"),
      p("Dehne das Band leicht. Es sollte sich gleichmäßig dehnen und danach sofort wieder zusammenziehen. Wellen oder dauerhaftes Ausleiern sind ein Zeichen für schwächere Qualität. Mehr dazu in „Lycra erklärt“."),
      { type: "links", items: [{ label: "Lycra erklärt", to: "/wissen/lycra-erklaert" }] },
      h("Test 4: Die Rückseite prüfen"),
      p("Prüfe, welche Seite weich ist, und merke dir, welche zur Haut gehört. Das spart beim Nähen Fehler. Die weiche Seite kommt immer zur Haut."),
      h("Test 5: Die Etikettprüfung"),
      p("Lies die Beschreibung: Begriffe wie Velourgummi, Plüschgummi oder Samtgummi weisen darauf hin. Beachte, dass die Namen im Handel nicht einheitlich benutzt werden. Die Materialangabe steht meist im Shop oder auf dem Etikett. [Eure Produktangaben ergänzen.]"),
      h("Verwechslungsgefahr"),
      { type: "cards", items: [
        { title: "Flachgummi", text: "beide Seiten glatt, kein weicher Flor" },
        { title: "Picotgummi", text: "hat eine Kante mit kleinen Schlaufen (siehe „Unterschied Picot und Paspel“)" },
        { title: "Silikonband", text: "hat auf einer Seite einen rutschhemmenden Streifen" },
        { title: "Schulterband", text: "für Träger, nicht für Unterbrust und Beinabschluss (siehe „Schulterband erklärt“)" },
      ] },
    ],
    relatedSlugs: ["velourgummi-erklaert", "unterschied-picot-und-paspel", "schulterband-erklaert"],
    pinTitle: "Woran erkenne ich Velourgummi?",
    pinSubtitle: "5 einfache Tests",
    faq: [
      { q: "Kann Velourgummi auch auf beiden Seiten weich sein?", a: "Das gibt es. Bei Bändern mit zwei weichen Seiten sollte die Beschreibung das erwähnen. Bei der klassischen Variante ist nur eine Seite weich." },
      { q: "Kann ich Velourgummi und Flachgummi mischen?", a: "Ja, aber an Stellen mit Hautkontakt ist Velourgummi angenehmer." },
      { q: "Woher weiß ich die richtige Breite?", a: "Das Schnittmuster nennt sie. [Verweis auf eure Breitenübersicht.]" },
    ],
    fazit: "Mit fühlen, hinschauen und dehnen erkennst du Velourgummi sicher. Und wenn du dir nicht sicher bist: Fordere ein kleines Muster an und probiere es aus.",
  },
  "spitze-erklaert": {
    h1: "spitze erklärt: von zart bis edel, und wie sie lange schön bleibt",
    seoTitle: "Spitze erklärt: Arten, Qualität und richtige Pflege",
    description: "Chantilly, Leavers, Guipure oder Raschel? So erkennst du die Spitzenarten bei Dessous, woran du gute Qualität siehst und wie du sie sanft wäschst.",
    readMinutes: 7,
    relatedSlugs: ["lycra-erklaert", "wie-vermesse-ich-mich-richtig"],
    pinTitle: "spitze erklärt: die 5 wichtigsten arten",
    pinSubtitle: "chantilly · leavers · guipure · raschel · pflegeregeln",
    body: [
      p("Spitze ist das Material, bei dem Dessous sofort nach Dessous aussehen. Sie wirkt zart, romantisch und edel. Aber nicht jede Spitze ist gleich: Es gibt feine, schwere, dehnbare und steife Varianten. Hier lernst du die wichtigsten kennen und erfährst, wie du Qualität erkennst und Spitze richtig pflegst."),
      { type: "ul", items: [
        "Spitze ist ein durchbrochenes Gewebe mit Muster, bei Dessous meist aus Nylon (Polyamid), Polyester, Baumwolle oder Seide, oft mit Elastan.",
        "Die bekanntesten Arten sind Chantilly, Leavers, Alençon, Guipure und Raschelspitze.",
        "Gute Spitze erkennst du an sauberem Muster, weichen Rändern und gleichmäßiger Dichte.",
        "Pflege: von Hand oder im Schonprogramm, im Wäschenetz, nie in den Trockner.",
      ] },
      h("wie entsteht spitze?"),
      p("Echte Spitze entsteht, indem Fäden zu einem Muster verschlungen, verknüpft oder verwebt werden, früher komplett von Hand. Heute wird der Großteil auf Maschinen gefertigt. Die klassischen Zentren der Spitzenherstellung liegen in Frankreich (Calais, Caudry), aber auch Italien und andere Länder haben lange Traditionen. [Herkunft eurer Spitze ergänzen, nur wenn zutreffend.]"),
      h("die wichtigsten spitzenarten"),
      { type: "cards", items: [
        { title: "Chantilly", text: "sehr fein und zart, mit Blüten- und Ranken-Mustern, die meist von einem dünnen Faden umrandet sind. Der Klassiker für romantische Dessous und Brautwäsche." },
        { title: "Leavers", text: "auf sogenannten Leavers-Maschinen gefertigt, sehr fein und detailreich. Gilt als besonders hochwertig und ist entsprechend teurer." },
        { title: "Alençon", text: "benannt nach der französischen Stadt Alençon. Typisch ist die Umrandung der Muster mit einer feinen Kordel, die ihnen Plastizität gibt." },
        { title: "Guipure", text: "schwere, kräftige Spitze ohne Netzgrund. Die Motive hängen direkt zusammen. Wirkt grafisch und ist weniger dehnbar." },
        { title: "Raschelspitze", text: "maschinell gestrickte Spitze, meist mit Elastan. Sie ist dehnbar, pflegeleicht und deshalb in Alltags-BHs und Bralettes am häufigsten." },
        { title: "Tüllspitze", text: "Muster, die auf feinem Netzgrund aufgestickt oder aufgebracht sind. Leicht und durchscheinend." },
      ] },
      h("woran erkennst du gute spitze?"),
      { type: "check", items: [
        "Das Muster ist sauber und gleichmäßig, ohne verzogene Stellen.",
        "Die Ränder (oft als Bogenkante) sind weich und fransen nicht aus.",
        "Die Spitze fühlt sich angenehm auf der Haut an, nicht kratzig. Bei BHs kommt dazu ein weiches Gummiband an Kanten.",
        "Es gibt keine losen Fäden und keine Löcher.",
        "Bei Dehnung geht sie gleichmäßig zurück.",
      ] },
      h("unter kleidung tragen"),
      p("Spitze kann sich durch enge Kleidung abzeichnen. Unter weißen oder eng anliegenden Oberteilen sind glatte Schalen-BHs mit Spitzenakzent sicherer. Spitze in deinem Hautton fällt weniger auf als Weiß."),
      h("so pflegst du spitze richtig"),
      { type: "ol", items: [
        "Von Hand waschen mit mildem Waschmittel in lauwarmem Wasser, oder im Wäschenetz im Schonprogramm.",
        "Verschlüsse schließen, damit sich die Spitze nicht verhakt.",
        "Nicht rubbeln und nicht auswringen. Wasser vorsichtig ausdrücken.",
        "Kein Weichspüler, kein Chlor.",
        "Flach trocknen, nicht auf der Heizung und nicht im Trockner.",
        "Nicht bügeln. Falls nötig, nur mit Tuch und niedriger Stufe, laut Etikett.",
      ] },
      { type: "info", text: "Halte dich im Zweifel immer an das Pflegeetikett, denn jede Spitze und jeder Mix verhält sich etwas anders." },
      h("typische fehler"),
      { type: "cards", items: [
        { title: "Zu heißes Waschen", text: "lässt Spitze steif werden." },
        { title: "Haken und Reißverschlüsse", text: "in der Maschine ziehen Fäden." },
        { title: "Jeden Tag dasselbe Set", text: "Ein Set, das jeden Tag getragen wird, verliert schneller die Form. Wechsel durch." },
      ] },
    ],
    faq: [
      { q: "Ist Spitze kratzig?", a: "Gute Spitze nicht. Eine weiche Kante und ein Futter aus Tüll oder Baumwolle machen den Unterschied." },
      { q: "Welche Spitze ist am dehnbarsten?", a: "Raschelspitze mit Elastan." },
      { q: "Kann ich Spitze in die Waschmaschine geben?", a: "Meist im Schonprogramm im Wäschenetz. Prüfe das Etikett." },
      { q: "Ist Spitze etwas für jeden Tag?", a: "Ja, wenn sie weich verarbeitet ist. Für den Alltag eignen sich dehnbare Raschelspitzen, für besondere Anlässe feine Chantilly- oder Leavers-Spitze." },
      { q: "Welche Spitze für Brautdessous?", a: "Meist feine, glatt aufliegende Spitze wie Chantilly. Wähle sie so, dass sie unter dem Kleid nicht aufträgt. [Verlinkung zum Brautdessous-Guide, vorerst Platzhalter-Link.]" },
    ],
    fazit: "Spitze ist kein Einheitsstoff. Wer die Arten kennt, findet leichter die richtige: fein und romantisch, kräftig und grafisch oder dehnbar für jeden Tag. Mit sanfter Pflege bleibt sie lange schön.",
  },
};

/** Badeanzug-Kurse von Jana, wörtlich übernommen; [Platzhalter] bleiben sichtbar. */
const BADEANZUG_SLUGS = [
  "wie-vermesse-ich-mich-fuer-einen-badeanzug",
  "was-brauche-ich-fuer-einen-badeanzug",
  "welches-schnittmuster-sollte-ich-fuer-einen-badeanzug-waehlen",
  "wie-passe-ich-meinen-badeanzug-schnitt-an-mich-an",
  "wie-schneide-ich-die-teile-fuer-meinen-badeanzug-zu",
  "wie-naehe-ich-meinen-badeanzug",
  "wie-geht-es-nach-dem-naehen-weiter-badeanzug",
];
const badeanzugRelated = (slug: string) => BADEANZUG_SLUGS.filter((x) => x !== slug);
const BADEANZUG: Record<string, Partial<Article>> = {
  "wie-vermesse-ich-mich-fuer-einen-badeanzug": {
    description: "Brust, Taille, Hüfte und Torsolänge: So misst du dich für deinen Badeanzug.",
    body: [
      p("Ein Badeanzug sitzt nur, wenn die Länge stimmt. Darum misst du zusätzlich deinen Oberkörper."),
      h("Du brauchst"),
      { type: "check", items: ["weiches Maßband", "Spiegel", "am besten eine zweite Person für die Torsolänge"] },
      h("Schritte"),
      { type: "ol", items: [
        "Brustumfang: an der vollsten Stelle, locker.",
        "Taille: an der schmalsten Stelle.",
        "Hüfte: an der breitesten Stelle.",
        "Torsolänge: Maßband von der Schulter durch den Schritt und zurück zur Schulter führen, locker, nicht ziehen.",
        "Vergleiche mit der Größentabelle deines Schnittmusters. [Größentabelle eures Schnittmusters einfügen]",
      ] },
      { type: "info", text: "Bademode sitzt eng. Folge den Angaben im Schnittmuster, nicht deiner Kaufgröße." },
    ],
  },
  "was-brauche-ich-fuer-einen-badeanzug": {
    description: "Badestoff, Futter, Gummi und Zubehör für deinen selbstgenähten Badeanzug.",
    body: [
      p("Für einen Badeanzug brauchst du besondere Materialien. Das ist die Liste."),
      h("Stoffe"),
      p("elastischer Badestoff sowie passendes Futter. Die Menge steht im Schnittmuster. [Eure Stoffempfehlung ergänzen]"),
      h("Gummi und Bänder"),
      p("elastisches Band für Ausschnitt, Armausschnitte und Beinabschlüsse, dazu Träger je nach Schnitt. [Euer Zubehör ergänzen]"),
      h("Zubehör"),
      p("Cups oder Einlagen, Ringe, Schieber, falls dein Schnitt sie vorsieht. [Euer Zubehör ergänzen]"),
      h("Werkzeug"),
      p("Stretchnadel, passendes Nähgarn, Wonder Clips, Rollschneider oder Schere, Maßband."),
      { type: "info", text: "Lies die Pflegehinweise des Stoffherstellers, bevor du Garn und Gummi auswählst." },
    ],
  },
  "welches-schnittmuster-sollte-ich-fuer-einen-badeanzug-waehlen": {
    description: "Mit Cups oder ohne, tiefer Rücken oder sportlich: So findest du deinen Schnitt.",
    body: [
      p("Badeanzug-Schnitte unterscheiden sich in Ausschnitt, Rücken und Halt."),
      h("Die Varianten"),
      { type: "cards", items: [
        { title: "Klassischer Badeanzug", text: "Träger und rundes Oberteil" },
        { title: "Badeanzug mit tiefem Rücken", text: "Der Rücken ist weit ausgeschnitten, oft bis zur Taille. Das wirkt elegant, funktioniert aber nur mit einem Schnittmuster, das dafür gemacht ist, damit der Badeanzug trotzdem sicher hält." },
        { title: "Sportlicher Schnitt", text: "mehr Abdeckung und Halt" },
      ] },
      h("Drei Fragen vorab"),
      { type: "check", items: ["Wofür brauchst du ihn: Strand, Schwimmen oder Sport?", "Wie viel Halt brauchst du?", "Wie viel Nähpraxis hast du?"] },
      h("Unsere Schnittmuster"),
      p("[Eure Badeanzug-Schnittmuster mit Link ergänzen]"),
    ],
  },
  "wie-passe-ich-meinen-badeanzug-schnitt-an-mich-an": {
    description: "Torsolänge, Oberteil und Beinausschnitt: So sitzt dein Badeanzug-Schnitt.",
    body: [
      p("Beim Badeanzug ist die Länge entscheidend. Ein Probeteil zeigt dir, ob alles passt."),
      h("Schritte"),
      { type: "ol", items: [
        "Nähe ein Probeteil aus Reststoff mit ähnlicher Dehnung.",
        "Probiere es an und bewege dich: Arme heben, bücken, sitzen.",
        "Notiere, was nicht passt.",
        "Ändere nur eine Sache auf einmal.",
      ] },
      h("Typische Anpassungen"),
      { type: "cards", items: [
        { title: "Der Badeanzug zieht an den Schultern", text: "Torso verlängern" },
        { title: "Der Badeanzug schlägt Falten", text: "Torso kürzen" },
        { title: "Das Oberteil sitzt nicht", text: "Cup oder Weite anpassen" },
      ] },
      { type: "info", text: "Übertrage jede Änderung auf das Schnittmuster." },
    ],
  },
  "wie-schneide-ich-die-teile-fuer-meinen-badeanzug-zu": {
    description: "Dehnrichtung, Stoff und Futter: So schneidest du Bademode sauber zu.",
    body: [
      p("Badestoff ist glatt und rutschig. Mit etwas Sorgfalt gelingt der Zuschnitt."),
      h("Schritte"),
      { type: "ol", items: [
        "Stoff nach Pflegehinweis vorbereiten.",
        "Dehnrichtung laut Schnittmuster beachten.",
        "Teile auflegen und mit Gewichten fixieren.",
        "Mit Rollschneider oder scharfer Schere zuschneiden. Dasselbe gilt für das Futter.",
        "Markierungen übertragen, Teile beschriften.",
      ] },
      { type: "info", text: "Der Stoff darf beim Zuschneiden nicht gezogen werden." },
    ],
  },
  "wie-naehe-ich-meinen-badeanzug": {
    description: "Vom Oberteil bis zu den Beinabschlüssen: dein Badeanzug Schritt für Schritt.",
    body: [
      p("Die genaue Reihenfolge steht in deinem Schnittmuster. So ist der typische Ablauf."),
      h("Der Ablauf"),
      { type: "ol", items: [
        "Oberteil mit Futter zusammensetzen",
        "Vorder- und Rückenteil verbinden, Seitennähte schließen",
        "Ausschnitt und Armausschnitte einfassen",
        "Beinabschlüsse einfassen",
        "Träger anbringen und sichern",
      ] },
      h("Nähtipps"),
      { type: "check", items: ["Zickzack oder Dreifach-Zickzack mit Stretchnadel", "Band gleichmäßig und leicht mitdehnen", "Enden von Trägern mehrfach sichern"] },
      { type: "info", text: "Teste Stichart und Dehnung zuerst an einem Probestück." },
    ],
  },
  "wie-geht-es-nach-dem-naehen-weiter-badeanzug": {
    description: "Anprobe, Feinschliff und Pflege für deinen fertigen Badeanzug.",
    body: [
      p("Dein Badeanzug ist fertig. Jetzt prüfst du den Sitz."),
      h("Anprobe"),
      p("Probiere ihn an und bewege dich: sitzen, bücken, Arme heben."),
      h("Feinschliff"),
      p("Fäden vernähen, Träger einstellen, Gummi prüfen."),
      h("Pflege"),
      p("Folge den Pflegehinweisen deines Stoffs. Spüle Bademode nach dem Tragen aus und trockne sie flach."),
      h("Dein nächstes Teil"),
      p("Ein passender Bikini im selben Stoff oder ein weiteres Modell."),
    ],
  },
};
for (const slug of BADEANZUG_SLUGS) BADEANZUG[slug] = { ...BADEANZUG[slug], relatedSlugs: badeanzugRelated(slug) };

/** BH-Kurse von Jana, wörtlich übernommen; [Platzhalter] bleiben sichtbar. */
const W = (slug: string) => `/wissen/${slug}`;
const BH_KURSE: Record<string, Partial<Article>> = {
  "was-brauche-ich-fuer-einen-bh": {
    body: [
      p("Ein BH besteht aus mehreren Teilen, und jedes braucht sein eigenes Material. Hier siehst du, was du besorgst, bevor du anfängst. Die genauen Mengen und Breiten stehen immer in der Materialliste deines Schnittmusters."),
      { type: "ul", items: [
        "Du brauchst Stoff, elastische Bänder, Zubehör und das passende Werkzeug.",
        "Die Materialliste deines Schnittmusters ist verbindlich.",
        "Das Zubehör muss zur Bandbreite passen, sonst rutscht der Träger.",
        "Plane eine kleine Reserve für ein Probeteil ein.",
      ] },
      h("Stoffe"),
      p("Je nach Schnitt brauchst du einen Außenstoff, ein Futter und oft einen festen Stoff für das Rückenteil. Typische Materialien sind elastische Spitze, Stretchjersey und Netzstoffe. Welche Dehnbarkeit dein Schnittmuster verlangt, steht in der Anleitung. [Eure Stoffempfehlung ergänzen]"),
      { type: "cards", items: [
        { title: "Außenstoff", text: "bestimmt Optik und Dehnung. Mehr zu Spitze in „Spitze erklärt“." },
        { title: "Futter", text: "liegt auf der Haut und sollte weich sein." },
        { title: "Rückenteil", text: "braucht Halt. Das Schnittmuster nennt das passende Material." },
      ] },
      { type: "links", items: [{ label: "Spitze erklärt", to: W("spitze-erklaert") }] },
      h("Gummis und Bänder"),
      { type: "check", items: [
        "Unterbrustband: wird mit elastischem Band eingefasst, zum Beispiel mit Velourgummi. Mehr dazu in „Velourgummi erklärt“.",
        "Träger: brauchen Schulterband. Mehr dazu in „Schulterband erklärt“.",
        "Kanten: je nach Schnitt Picotgummi oder glatte Kanten. Mehr dazu in „Unterschied Picot und Paspel“.",
      ] },
      p("[Eure Bänder und Breiten ergänzen]"),
      { type: "links", items: [
        { label: "Velourgummi erklärt", to: W("velourgummi-erklaert") },
        { label: "Schulterband erklärt", to: W("schulterband-erklaert") },
        { label: "Unterschied Picot und Paspel", to: W("unterschied-picot-und-paspel") },
      ] },
      h("Zubehör"),
      { type: "check", items: [
        "Ringe und Schieber für die Träger, in der Innenweite passend zum Schulterband",
        "Verschluss mit Haken und Ösen für den Rücken",
        "Bei Bügel-BHs: Bügel und Bügelband",
        "Optional bei Cups mit Form: Einlagen oder Schaumstoff",
      ] },
      p("[Euer Zubehör ergänzen]"),
      h("Werkzeug"),
      { type: "check", items: [
        "Nähmaschine mit Zickzack- oder Dreifach-Zickzackstich",
        "feine Stretchnadel",
        "Nähgarn passend zum Stoff",
        "Wonder Clips oder Nadeln",
        "Rollschneider und Schneidematte oder scharfe Schere",
        "Maßband und Schnittmuster",
        "Trenner und kleine Schere",
      ] },
      h("Menge und Reserve"),
      p("Kaufe die Mengen laut Schnittmuster. Wenn du das erste Mal einen BH nähst, besorge etwas mehr Stoff und Gummi, damit du ein Probeteil nähen kannst. Mehr dazu in „Wie passe ich meinen BH-Schnitt an mich an?“."),
      { type: "links", items: [{ label: "Wie passe ich meinen BH-Schnitt an mich an?", to: W("wie-passe-ich-meinen-bh-schnitt-an-mich-an") }] },
      h("Typische Fehler beim Einkauf"),
      { type: "cards", items: [
        { title: "Das Zubehör passt nicht zur Bandbreite.", text: "Lösung: Breite des Schulterbands messen und die Innenweite von Ring und Schieber prüfen." },
        { title: "Der Stoff dehnt sich anders als im Schnittmuster verlangt.", text: "Lösung: Dehnbarkeit laut Anleitung prüfen." },
        { title: "Zu wenig Material.", text: "Lösung: Reserve einplanen." },
      ] },
    ],
    faq: [
      { q: "Brauche ich für jeden BH Bügel?", a: "Nein. Ob dein Schnitt Bügel braucht, steht im Schnittmuster. Bralettes kommen ohne aus." },
      { q: "Kann ich Reststoffe verwenden?", a: "Für das Probeteil ja. Für das fertige Teil achte auf passende Dehnbarkeit und Hautverträglichkeit." },
      { q: "Welche Nadel brauche ich?", a: "Eine feine Stretchnadel, die Stärke richtet sich nach dem Stoff. [Eure Empfehlung ergänzen]" },
      { q: "Wo finde ich alles?", a: "[Link zu eurem Materialangebot einfügen]" },
    ],
    fazit: "Wenn du die Materialliste deines Schnittmusters abarbeitest und die Zubehörbreiten prüfst, hast du alles, was du brauchst. Eine kleine Reserve macht das Probeteil möglich.",
    relatedSlugs: ["wie-vermesse-ich-mich-fuer-einen-bh", "welches-schnittmuster-sollte-ich-fuer-einen-bh-waehlen", "wie-naehe-ich-meinen-bh"],
  },
  "welches-schnittmuster-sollte-ich-fuer-einen-bh-waehlen": {
    body: [
      p("Nicht jeder BH-Schnitt passt zu jeder Brust und zu jedem Nähstand. Mit ein paar Fragen findest du das Schnittmuster, das zu dir passt."),
      { type: "ul", items: [
        "Es gibt BHs mit und ohne Bügel, mit weichen oder geformten Cups.",
        "Frag dich, wie viel Halt du brauchst und wie viel Nähpraxis du hast.",
        "Für den Einstieg sind Modelle mit wenigen Teilen meist leichter.",
        "Ein Probeteil zeigt, ob der Schnitt zu dir passt.",
      ] },
      h("Die Arten im Überblick"),
      { type: "cards", items: [
        { title: "Bralette", text: "ohne Bügel, weich, wenige Teile" },
        { title: "Triangel-BH", text: "einfacher Schnitt, oft verstellbar" },
        { title: "BH mit Bügel", text: "mehr Halt und Form" },
        { title: "BH mit geformten Cups", text: "glatte Form unter Kleidung" },
        { title: "Longline- oder Bustier-Schnitt", text: "verlängertes Unterbrustband" },
      ] },
      p("[Nur die Modelle nennen, die ihr im Angebot habt]"),
      h("Drei Fragen vorab"),
      { type: "check", items: [
        "Wie viel Halt brauche ich? Bei größeren Cups geben Bügel und mehrere Schnittteile oft mehr Halt.",
        "Wo trage ich ihn? Unter enger Kleidung eignen sich glatte Cups, zu Hause oft weiche Modelle.",
        "Wie viel Nähpraxis habe ich? Starte mit einem Modell, das wenige Teile hat.",
      ] },
      h("Brustform und Größe"),
      p("Jede Brust ist anders, und Größe allein sagt wenig über den passenden Schnitt. Bei kleineren Cups funktionieren weiche Modelle oft gut, bei größeren Cups sind Schnitte mit mehr Teilen und Bügel häufig stabiler. Das sind Erfahrungswerte und keine festen Regeln. Ein Probeteil schafft Klarheit. Vorher solltest du dich vermessen, siehe „Wie vermesse ich mich für einen BH?“."),
      { type: "links", items: [{ label: "Wie vermesse ich mich für einen BH?", to: W("wie-vermesse-ich-mich-fuer-einen-bh") }] },
      h("Wie schwer ist der Schnitt?"),
      { type: "cards", items: [
        { title: "Einsteiger", text: "wenige Teile, kein Bügel, einfache Kanten" },
        { title: "Fortgeschrittene", text: "mehrere Teile, Futter, Bügeltunnel" },
      ] },
      p("[Eure Einstufung je Schnittmuster ergänzen]"),
      h("Unsere Schnittmuster"),
      p("[Eure BH-Schnittmuster mit Bild, Kurzbeschreibung, Schwierigkeitsgrad und Link ergänzen]"),
      h("Typische Fehler bei der Wahl"),
      { type: "cards", items: [
        { title: "Ein Schnitt, der zu viele Teile hat.", text: "Lösung: für den Einstieg ein einfacheres Modell wählen." },
        { title: "Die Größentabelle wird nicht beachtet.", text: "Lösung: immer nach den eigenen Maßen wählen." },
        { title: "Das Material passt nicht zum Schnitt.", text: "Lösung: Materialliste des Schnittmusters prüfen." },
      ] },
    ],
    faq: [
      { q: "Kann ich als Anfängerin einen BH mit Bügel nähen?", a: "Ja, aber plane mehr Zeit ein. Ein Bralette ist leichter für den Start." },
      { q: "Muss ich meine Größe kennen?", a: "Ja. Miss dich vorher, siehe „Wie vermesse ich mich für einen BH?“." },
      { q: "Kann ich Schnitte kombinieren?", a: "Das gelingt mit Erfahrung. Für den Anfang bleib bei einem Schnittmuster." },
      { q: "Wie finde ich heraus, ob der Schnitt passt?", a: "Mit einem Probeteil. Mehr dazu in „Wie passe ich meinen BH-Schnitt an mich an?“." },
    ],
    fazit: "Wähle das Modell, das zu deinem Halt-Bedürfnis und deiner Nähpraxis passt. Mit Erfahrung wagst du dich an aufwendigere Schnitte.",
    relatedSlugs: ["was-brauche-ich-fuer-einen-bh", "wie-vermesse-ich-mich-fuer-einen-bh", "wie-passe-ich-meinen-bh-schnitt-an-mich-an"],
  },
  "wie-passe-ich-meinen-bh-schnitt-an-mich-an": {
    body: [
      p("Selbst bei der richtigen Größe sitzt ein BH nicht immer sofort perfekt. Ein Probeteil zeigt dir, was du ändern musst, bevor du den guten Stoff zuschneidest."),
      { type: "ul", items: [
        "Nähe immer zuerst ein Probeteil.",
        "Ändere nur eine Sache auf einmal.",
        "Übertrage jede Änderung auf das Schnittmuster.",
        "Notiere, was du geändert hast.",
      ] },
      h("Warum ein Probeteil?"),
      p("Stoff und Zubehör sind schnell verbraucht. Ein Probeteil aus günstigem Stoff schützt davor, das gute Material zu verschwenden, und zeigt dir den Sitz am eigenen Körper."),
      h("Das Probeteil nähen"),
      { type: "ol", items: [
        "Wähle einen günstigen Stoff mit ähnlicher Dehnung wie der Originalstoff.",
        "Schneide die Teile zu, siehe „Wie schneide ich die Teile für meinen BH zu?“.",
        "Nähe das Probeteil grob zusammen, auch ohne Bügel oder Zubehör, wenn möglich.",
        "Probiere es an einem Tag an, an dem du dich wohlfühlst.",
      ] },
      { type: "links", items: [{ label: "Wie schneide ich die Teile für meinen BH zu?", to: W("wie-schneide-ich-die-teile-fuer-meinen-bh-zu") }] },
      h("Die Anprobe: Worauf du achtest"),
      { type: "check", items: [
        "Das Band sitzt waagerecht und rutscht nicht hoch.",
        "Die Cups liegen glatt an, ohne Falten oder Überquellen.",
        "Der Steg liegt am Brustbein an.",
        "Die Träger schneiden nicht ein und bleiben an ihrem Platz.",
        "Du kannst dich normal bewegen.",
      ] },
      h("Typische Probleme und was hilft"),
      { type: "cards", items: [
        { title: "Das Band rutscht hoch", text: "Das Band ist zu weit. Eine Größe kleiner im Band probieren." },
        { title: "Die Brust quillt über", text: "Der Cup ist zu klein. Cup vergrößern." },
        { title: "Der Cup wirft Falten", text: "Der Cup ist zu groß oder die Form passt nicht. Cup verkleinern oder anderen Schnitt wählen." },
        { title: "Der Steg liegt nicht an", text: "Der Cup ist oft zu klein." },
        { title: "Die Träger schneiden ein", text: "Meist trägt das Band zu wenig. Bandgröße prüfen." },
        { title: "Der Bügel drückt", text: "Der Cup ist zu klein oder die Bügelform passt nicht." },
      ] },
      p("[Konkrete Änderungsschritte je Schnittmuster ergänzen]"),
      h("So änderst du den Schnitt"),
      { type: "ol", items: [
        "Notiere das Problem und die vermutete Ursache.",
        "Ändere nur ein Schnittteil oder ein Maß.",
        "Schneide und nähe ein neues Probeteil.",
        "Prüfe, ob das Problem gelöst ist.",
        "Übertrage die Änderung auf dein Originalschnittmuster.",
      ] },
      h("Typische Fehler"),
      { type: "cards", items: [
        { title: "Zu viele Änderungen auf einmal.", text: "Lösung: immer nur eine Sache ändern." },
        { title: "Änderungen werden nicht notiert.", text: "Lösung: direkt auf dem Schnittmuster festhalten." },
        { title: "Probeteil und fertiger Stoff dehnen sich unterschiedlich.", text: "Lösung: ähnlichen Stoff wählen." },
      ] },
    ],
    faq: [
      { q: "Brauche ich immer ein Probeteil?", a: "Beim ersten Mal ja. Wenn du ein Schnittmuster gut kennst, kannst du darauf verzichten." },
      { q: "Wie oft muss ich anpassen?", a: "Das ist unterschiedlich. Mit der Zeit brauchst du weniger Änderungen." },
      { q: "Was, wenn ich unsicher bin?", a: "[Hinweis auf eure Beratung oder Community einfügen]" },
      { q: "Gilt die Anpassung auch für andere Schnitte?", a: "Teilweise. Notiere dir, was bei dir regelmäßig angepasst werden muss." },
    ],
    fazit: "Ein Probeteil und etwas Geduld führen zum perfekten Sitz. Notiere deine Änderungen, damit jedes weitere Teil leichter wird.",
    relatedSlugs: ["wie-vermesse-ich-mich-fuer-einen-bh", "wie-schneide-ich-die-teile-fuer-meinen-bh-zu", "wie-naehe-ich-meinen-bh"],
  },
  "wie-schneide-ich-die-teile-fuer-meinen-bh-zu": {
    body: [
      p("Ein sauberer Zuschnitt entscheidet über die Passform. Elastische Stoffe verziehen sich leicht, deshalb lohnt es sich, in Ruhe und mit System zu arbeiten."),
      { type: "ul", items: [
        "Stoffe vor dem Zuschnitt nach Pflegehinweis vorbereiten.",
        "Dehnrichtung und Fadenlauf laut Schnittmuster beachten.",
        "Mit Gewichten oder Nadeln fixieren und den Stoff nicht ziehen.",
        "Markierungen übertragen und alle Teile beschriften.",
      ] },
      h("Das brauchst du"),
      { type: "check", items: [
        "Rollschneider und Schneidematte oder scharfe Schere",
        "Gewichte oder Nadeln",
        "Schnittmuster und Anleitung",
        "Markierstift oder Kreide für Stoffe",
        "Stoffe, Futter und Spitze",
        "Zettel oder Klebeband zum Beschriften",
      ] },
      h("Stoff vorbereiten"),
      p("Wasche und bügle die Stoffe so, wie sie später gepflegt werden sollen. Das verhindert, dass sie sich nach dem Nähen noch verziehen. Bügle Spitze und empfindliche Stoffe nur nach Etikett. Mehr zu Spitze in „Spitze erklärt“."),
      { type: "links", items: [{ label: "Spitze erklärt", to: W("spitze-erklaert") }] },
      h("Dehnrichtung und Fadenlauf"),
      p("Die Dehnrichtung verläuft bei den meisten Teilen quer um den Körper. Das Schnittmuster markiert sie mit Pfeilen. Lege die Teile genau so auf. Wenn du sie falsch herum legst, passt das Teil später nicht."),
      h("Auflegen und Zuschneiden"),
      { type: "ol", items: [
        "Lege den Stoff flach und glatt auf, ohne ihn zu ziehen.",
        "Lege die Schnittteile mit den Pfeilen in die richtige Richtung auf.",
        "Fixiere sie mit Gewichten oder Nadeln.",
        "Schneide mit Rollschneider oder scharfer Schere zu. Führe die Schere nicht ruckartig.",
        "Bei Teilen, die mehrfach oder gespiegelt gebraucht werden, zähle genau nach.",
        "Schneide Futter und Spitze separat zu.",
      ] },
      { type: "info", text: "Schneide Spitze so, dass Bogenkanten und Muster an den richtigen Stellen liegen. [Eure Hinweise ergänzen]" },
      h("Markieren und Beschriften"),
      p("Übertrage Kerben, Punkte und Linien aus dem Schnittmuster auf den Stoff. Beschrifte jedes Teil mit Namen und Seite (links oder rechts), zum Beispiel mit einem Zettel oder Klebeband. So verwechselst du später nichts."),
      h("Typische Fehler"),
      { type: "cards", items: [
        { title: "Der Stoff wird beim Auflegen gezogen.", text: "Lösung: locker auflegen, nicht dehnen." },
        { title: "Die Dehnrichtung stimmt nicht.", text: "Lösung: Pfeile im Schnittmuster prüfen." },
        { title: "Teile werden nicht gezählt.", text: "Lösung: am Ende nachzählen." },
      ] },
    ],
    faq: [
      { q: "Rollschneider oder Schere?", a: "Beides funktioniert. Der Rollschneider ist bei elastischen Stoffen oft genauer." },
      { q: "Muss ich den Stoff vorwaschen?", a: "Ja, wenn er später gewaschen wird. Halte dich an den Pflegehinweis." },
      { q: "Wie schneide ich Spitze am besten zu?", a: "Mit scharfer Schere und ruhiger Hand, Muster beachten." },
      { q: "Was, wenn ich mich verschneide?", a: "Frage nach Ersatz oder plane eine Reserve ein. [Hinweis auf euren Stoff-Service ergänzen]" },
    ],
    fazit: "Mit sauberer Vorbereitung und Geduld gelingt der Zuschnitt. Zähle am Ende alle Teile und lege sie geordnet bereit.",
    relatedSlugs: ["wie-passe-ich-meinen-bh-schnitt-an-mich-an", "wie-naehe-ich-meinen-bh", "was-brauche-ich-fuer-einen-bh"],
  },
  "wie-naehe-ich-meinen-bh": {
    body: [
      p("Dein Stoff ist zugeschnitten, jetzt wird genäht. Die genaue Reihenfolge steht in deinem Schnittmuster. Hier siehst du den typischen Ablauf und die Tricks, die das Nähen leichter machen."),
      { type: "ul", items: [
        "Nähe mit Zickzack- oder Dreifach-Zickzackstich und feiner Stretchnadel.",
        "Elastische Bänder gleichmäßig und leicht mitdehnen.",
        "Enden von Trägern mehrfach sichern.",
        "Teste Stich und Dehnung zuerst an einem Probestück.",
      ] },
      h("Vorbereitung"),
      { type: "check", items: [
        "Stretchnadel eingesetzt und passendes Garn gewählt",
        "Stichart an einem Probestück getestet",
        "Alle Teile zugeschnitten und beschriftet",
        "Wonder Clips und Nadeln bereit",
        "Schnittmuster-Anleitung griffbereit",
      ] },
      h("Der Ablauf"),
      { type: "ol", items: [
        "Cups vorbereiten: Teile des Cups verbinden.",
        "Cups mit Futter versehen, falls vorgesehen.",
        "Cups mit dem Mittelteil (Steg) verbinden.",
        "Bei Bügel-BHs: den Bügeltunnel nähen und den Bügel einschieben.",
        "Unterbrustband mit elastischem Band einfassen.",
        "Träger vorbereiten und anbringen.",
        "Rückenteil mit Verschluss anbringen.",
        "Kanten und Enden versäubern.",
      ] },
      { type: "info", text: "Probiere vor dem Feinschliff an, damit du Fehler vor den letzten Nähten bemerkst." },
      h("Elastische Bänder einnähen"),
      p("Elastische Bänder werden angepasst an die Stoffkante eingenäht. Stecke sie mit Wonder Clips an den Viertelpunkten fest und dehne sie beim Nähen gleichmäßig leicht mit. Lege die weiche Seite zur Haut. Mehr dazu in „Velourgummi erklärt“ und „Unterschied Picot und Paspel“. [Längen laut Schnittmuster]"),
      { type: "links", items: [
        { label: "Velourgummi erklärt", to: W("velourgummi-erklaert") },
        { label: "Unterschied Picot und Paspel", to: W("unterschied-picot-und-paspel") },
      ] },
      h("Träger und Verschluss"),
      p("Schneide das Schulterband nach Anleitung zu und gib Länge für die Verstellung zu. Fädele es durch Schieber und Ring und sichere die Enden mit einer engen Naht. Mehr dazu in „Schulterband erklärt“. Den Verschluss mit Haken und Ösen nähst du laut Anleitung ein. [Euren Verschluss ergänzen]"),
      { type: "links", items: [{ label: "Schulterband erklärt", to: W("schulterband-erklaert") }] },
      h("Der Bügeltunnel (nur bei Bügel-BHs)"),
      p("Der Bügeltunnel nimmt den Bügel auf. Nähe ihn sauber und prüfe, ob der Bügel hineinpasst, bevor du ihn schließt. Schließe den Tunnel so, dass der Bügel nicht herausrutscht. [Eure Anleitung und Bügelgrößen ergänzen]"),
      h("Typische Fehler"),
      { type: "cards", items: [
        { title: "Das Band ist zu stark gedehnt eingenäht und wellt sich.", text: "Lösung: gleichmäßig und leicht mitdehnen." },
        { title: "Die Träger reißen aus.", text: "Lösung: Enden mehrfach sichern." },
        { title: "Die Nadel ist zu dick und hinterlässt Löcher.", text: "Lösung: feine Stretchnadel nehmen." },
      ] },
    ],
    faq: [
      { q: "Welchen Stich nehme ich?", a: "Zickzack oder Dreifach-Zickzack. Teste vorher an einem Probestück." },
      { q: "Muss ich versäubern?", a: "Das hängt vom Stoff ab. Bei elastischen Stoffen fransen die Kanten oft nicht aus." },
      { q: "Kann ich den BH mit der Hand nähen?", a: "Möglich, aber mit der Maschine halten die elastischen Nähte besser." },
      { q: "Was mache ich bei Problemen?", a: "[Hinweis auf eure Community oder Beratung einfügen]" },
    ],
    fazit: "Mit ruhiger Hand und dem passenden Stich gelingt der BH. Teste vorher am Probestück und sichere stark belastete Stellen mehrfach.",
    relatedSlugs: ["wie-schneide-ich-die-teile-fuer-meinen-bh-zu", "wie-geht-es-nach-dem-naehen-weiter-bh", "was-brauche-ich-fuer-einen-bh"],
  },
  "wie-geht-es-nach-dem-naehen-weiter-bh": {
    body: [
      p("Der BH ist genäht. Jetzt entscheidet sich, ob er wirklich sitzt. Mit Anprobe, Feinschliff und der richtigen Pflege hast du lange Freude daran."),
      { type: "ul", items: [
        "Probiere den BH an und trage ihn eine Weile.",
        "Vernähe Fäden und prüfe Träger und Verschluss.",
        "Pflege ihn schonend und halte dich an die Pflegehinweise.",
        "Notiere, was du beim nächsten Mal ändern willst.",
      ] },
      h("Die Anprobe"),
      { type: "check", items: [
        "Das Band sitzt waagerecht und rutscht nicht hoch.",
        "Die Cups liegen glatt an.",
        "Der Steg liegt am Brustbein an.",
        "Die Träger schneiden nicht ein.",
        "Du kannst dich normal bewegen.",
      ] },
      p("Mehr zu Problemen in „Wie passe ich meinen BH-Schnitt an mich an?“."),
      { type: "links", items: [{ label: "Wie passe ich meinen BH-Schnitt an mich an?", to: W("wie-passe-ich-meinen-bh-schnitt-an-mich-an") }] },
      h("Der Feinschliff"),
      { type: "check", items: [
        "Fäden vernähen und überstehende Enden abschneiden.",
        "Träger auf die richtige Länge stellen.",
        "Verschluss und Ösen prüfen.",
        "Naht an stark belasteten Stellen kontrollieren.",
      ] },
      h("Pflege"),
      p("Wasche den BH schonend, am besten von Hand oder im Wäschenetz im Schonprogramm, in lauwarmem Wasser und ohne Weichspüler. Trockne ihn flach und nicht auf der Heizung oder im Trockner. Halte dich im Zweifel an die Pflegehinweise deiner Stoffe. Mehr zur Pflege in „Lycra erklärt“ und „Spitze erklärt“."),
      { type: "links", items: [
        { label: "Lycra erklärt", to: W("lycra-erklaert") },
        { label: "Spitze erklärt", to: W("spitze-erklaert") },
      ] },
      { type: "info", text: "Wechsle zwischen mehreren BHs, damit sich die elastischen Fasern erholen können." },
      h("Wenn etwas nicht passt"),
      { type: "cards", items: [
        { title: "Das Band ist zu weit oder zu eng", text: "beim nächsten Mal die Bandgröße anpassen." },
        { title: "Der Cup sitzt nicht", text: "Schnitt oder Größe prüfen." },
        { title: "Ein Träger rutscht", text: "Länge und Zubehör prüfen." },
      ] },
      p("Kleine Fehler lassen sich oft nachträglich korrigieren. Bei größeren Fehlern nutzt du das Wissen beim nächsten Teil."),
      h("Dein nächstes Teil"),
      p("Ein passendes Höschen im gleichen Stoff macht aus deinem BH ein Set. Notiere dir, was du beim nächsten Mal anders machen willst. Mehr dazu in „Was brauche ich für ein Höschen?“."),
      { type: "links", items: [{ label: "Was brauche ich für ein Höschen?", to: W("was-brauche-ich-fuer-ein-hoeschen") }] },
    ],
    faq: [
      { q: "Wie lange hält ein selbstgenähter BH?", a: "Das hängt von Material, Tragehäufigkeit und Pflege ab. Mit guter Pflege hält er lange." },
      { q: "Kann ich ihn nachträglich ändern?", a: "Kleine Änderungen sind oft möglich. Bei größeren Änderungen lohnt ein neues Teil." },
      { q: "Darf ich ihn in die Waschmaschine geben?", a: "Meist im Schonprogramm im Wäschenetz, aber immer nach Pflegehinweis." },
      { q: "Wo zeige ich mein Ergebnis?", a: "[Link zu eurer Community einfügen]" },
    ],
    fazit: "Ein selbstgenähter BH wird mit jedem Mal besser. Zeig dein Ergebnis gern in der Community und plane dein nächstes Teil.",
    relatedSlugs: ["wie-naehe-ich-meinen-bh", "wie-passe-ich-meinen-bh-schnitt-an-mich-an", "was-brauche-ich-fuer-ein-hoeschen"],
  },
};

export const ARTICLES: Article[] = [
  ...FIRST_PROJECT_TYPES.flatMap(firstProjectSteps),
  ...TOPICS.flatMap((t) => [...t.mainArticles, ...t.moreArticles]),
].map((x) =>
  x.slug === "wie-vermesse-ich-mich-fuer-einen-bikini"
    ? { ...x, body: BEISPIEL_BIKINI_VERMESSEN }
    : { ...x, body: beispielText(x.title, x.category), ...REDAKTION[x.slug], ...BADEANZUG[x.slug], ...BH_KURSE[x.slug] },
);

export const getArticle = (slug: string) => ARTICLES.find((x) => x.slug === slug);
export const filterArticles = (category?: string) =>
  category === "Schnittanpassung"
    ? ARTICLES.filter((x) => /schnitt.*anpass|passe.*schnitt/i.test(x.title))
    : category ? ARTICLES.filter((x) => x.category === category) : ARTICLES;

export type MenuEntry = {
  label: string;
  to: "/" | "/sew-a-week" | "/gutscheine" | "/projekte" | "/kategorie/$cat" | "/projekte/$slug" | "/materialien" | "/materialien/$group" | "/wissenswelt" | "/projektkurse" | "/mass-nehmen" | "/buegel" | "/wissen/$slug" | "/naeh-guide/$slug" | "/community" | "/events" | "/mein-club" | "/abbestellen" | "/abo" | "/club" | "/braletter" | "/bra-tv" | "/erfolgsstories" | "/faq";
  hash?: string;
  cat?: string; slug?: string; group?: string; category?: string;
  children?: MenuEntry[];
};

export const WISSEN_MENU: MenuEntry[] = [
  { label: "Alle Wissensartikel", to: "/wissenswelt" },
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
