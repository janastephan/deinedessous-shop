/**
 * SEW A WEEK – pflegbares Veranstaltungsmodell.
 *
 * Alle Angaben, die Jana für einen neuen Durchgang ändern muss, stehen hier –
 * die Seite selbst enthält keine hartcodierten Termine oder Preise.
 *
 * Wichtig: Solange ein Feld `null` ist, wird auf der Seite nichts erfunden.
 * `null` bedeutet also „noch nicht hinterlegt" und nicht „bitte ausdenken".
 */

export type SewWeekStatus = "open" | "closed" | "unknown";

export type SewWeekEvening = {
  /** Nummer im Ablauf, z. B. 1 für „Abend 1". */
  no: number;
  /** fester Kernbereich: Dein Körper, Dein Schnitt, Dein BH */
  title: string;
  emoji: string;
  /** ISO-Datum mit Uhrzeit, z. B. "2026-11-03T19:00:00+01:00" – oder null. */
  at: string | null;
  zoomLink: string | null;
};

export type SewWeekEdition = {
  name: string;
  edition: string;
  status: SewWeekStatus;
  startWindow: { year: number; fromMonth: number; toMonth: number; label: string };
  waitlistOpen: boolean;
  participationCost: number;
  materialPurchaseRequired: boolean;
  recording: { theory: boolean; personalQuestions: boolean };
  termine: SewWeekEvening[];
  registrationStart: string | null;
  registrationEnd: string | null;
  materialDeadline: string | null;
  shippingNote: string | null;
  /** Schnittmuster, das gemeinsam genäht wird. null = noch keine Projektseite im Shop. */
  projectSlug: string | null;
  projectName: string;
  projectNote: string;
  /** Shopify-Artikel-IDs, die zu diesem Durchgang gehören. */
  productIds: string[];
  /** Onlinekurs-IDs, die das Format ergänzen. */
  courseIds: string[];
};

const naechsterDurchgang: SewWeekEdition = {
  name: "SEW A WEEK",
    edition: "nächster Durchgang",
    status: "unknown",
    startWindow: { year: 2027, fromMonth: 1, toMonth: 2, label: "Ende Januar / Anfang Februar 2027" },
    waitlistOpen: true,
    participationCost: 0,
    materialPurchaseRequired: false,
    recording: { theory: true, personalQuestions: false },
    termine: [
      { no: 1, title: "Dein Körper", emoji: "📏", at: null, zoomLink: null },
      { no: 2, title: "Dein Schnitt", emoji: "✂️", at: null, zoomLink: null },
      { no: 3, title: "Dein BH", emoji: "👙", at: null, zoomLink: null },
    ],
    registrationStart: null,
    registrationEnd: null,
    materialDeadline: null,
    shippingNote: null,
  projectSlug: "bh-rose",
  projectName: "Rose",
  projectNote:
    "Rose ist unser Bügel-BH-Schnittmuster für die SEW A WEEK und wird in fünf Größengruppen angeboten.",
    productIds: ["acc-measure-kit", "acc-fit-wires", "acc-thread", "acc-needles"],
  courseIds: ["course-rose"],
};

export const CURRENT_EDITION: SewWeekEdition = naechsterDurchgang;
export const EDITIONS: SewWeekEdition[] = [naechsterDurchgang];

/** Nur Termine mit tatsächlich hinterlegtem Datum – nie erfundene Angaben. */
export function confirmedTermine(edition: SewWeekEdition): SewWeekEvening[] {
  return edition.termine.filter((t) => t.at !== null);
}

export type RegistrationView = {
  /** "anmeldung" = Formular, "warteliste" = Eintrag für die nächste Runde. */
  mode: "anmeldung" | "warteliste";
  statusLabel: string;
  headline: string;
  text: string;
  cta: string;
  hint: string;
};

export function registrationView(edition: SewWeekEdition): RegistrationView {
  if (edition.status === "open") {
    return {
      mode: "anmeldung",
      statusLabel: "Anmeldung geöffnet",
      headline: "Die Anmeldung für diese SEW A WEEK ist geöffnet.",
      text: "Trag dich ein – du bekommst die Termine, den Zoom-Link und die Vorbereitungshinweise per E-Mail.",
      cta: "Ich bin kostenlos dabei ❤️",
      hint: "Kostenlose Teilnahme. Keine Kaufverpflichtung.",
    };
  }

  if (edition.status === "closed") {
    return {
      mode: "warteliste",
      statusLabel: "Anmeldung geschlossen",
      headline: "Diese Runde ist voll. Für die nächste kannst du dich eintragen.",
      text: "Setz dich auf die Warteliste – wir schreiben dir, sobald die neuen Termine feststehen.",
      cta: "Kostenlos auf die Warteliste",
      hint: "Kostenlose Teilnahme. Keine Kaufverpflichtung.",
    };
  }

  return {
    mode: "warteliste",
    statusLabel: "Nächster Termin noch nicht bekannt",
    headline: "Der nächste Durchgang wird gerade geplant.",
    text: "Sobald die drei Termine feststehen, bekommst du von uns eine E-Mail – unverbindlich und ohne dass du etwas kaufen musst.",
    cta: "Kostenlos auf die Warteliste",
    hint: "Kostenlose Teilnahme. Keine Kaufverpflichtung.",
  };
}

/** Die drei Kernbereiche – Namen und Reihenfolge sind fest. */
export const PHASES = [
  {
    no: "01",
    title: "Dein Körper",
    emoji: "📏",
    sub: "Verstehen, messen, vorbereiten.",
  },
  {
    no: "02",
    title: "Dein Schnitt",
    emoji: "✂️",
    sub: "Die richtige Ausgangsgröße finden und deinen Schnitt anpassen.",
  },
  {
    no: "03",
    title: "Dein BH",
    emoji: "👙",
    sub: "Gemeinsam aus Schnitt und Materialien deinen BH nähen.",
  },
] as const;

export const HERO_FACTS = [
  "3 gemeinsame Live-Termine",
  "1 Woche",
  "Online via Zoom",
  "Teilnahme: 0 €",
  "Für BH-Nähanfängerinnen mit grundlegender Näherfahrung",
] as const;

export type EveningDetail = {
  no: number;
  title: string;
  emoji: string;
  headline: string;
  contents: string[];
  goal: string;
  note?: string;
  transparency?: string;
};

export const EVENINGS: EveningDetail[] = [
  {
    no: 1,
    title: "Dein Körper",
    emoji: "📏",
    headline: "Bevor wir deinen BH nähen, lernen wir erst einmal deinen Körper kennen.",
    contents: [
      "Welche typischen BH-Passformprobleme gibt es?",
      "Warum passt ein gekaufter BH häufig nicht richtig?",
      "Welche unterschiedlichen Brustformen und Brustmerkmale gibt es?",
      "Wie ist ein BH aufgebaut?",
      "Welche Maße sind für die Schnittauswahl wichtig?",
      "Wie messen wir Unterbrustweite, Oberweite und weitere relevante Körpermaße?",
      "Wie finden wir eine passende Ausgangsgröße?",
      "Was hat es mit BH-Bügeln auf sich?",
      "Welche Materialien benötigen wir später?",
    ],
    goal: "Du verstehst deinen Körper besser und weißt, welche Ausgangsbasis du für deinen BH brauchst.",
    note: "Für diesen Abend brauchst du kein komplettes BH-Materialpaket. Ein Maßband, Schreibmaterial und gegebenenfalls ein geeigneter BH zum Messen reichen.",
  },
  {
    no: 2,
    title: "Dein Schnitt",
    emoji: "✂️",
    headline: "Aus einem Schnittmuster wird Schritt für Schritt dein Schnitt.",
    contents: [
      "Das BH-Schnittmuster Rose kennenlernen",
      "Passende Größengruppe und Ausgangsgröße bestimmen",
      "Schnittteile und ihre Funktion verstehen",
      "Individuelle Anpassungen am Schnitt vorbereiten",
      "Passende Bügel auswählen",
      "Einen Probe-Cup beziehungsweise Probe-BH vorbereiten oder nähen",
      "Passform beurteilen",
      "Typische Passformprobleme erkennen",
    ],
    goal: "Du verstehst, wie du deinen BH-Schnitt auf deine Körpermaße und deine Brustform abstimmst.",
  },
  {
    no: 3,
    title: "Dein BH",
    emoji: "👙",
    headline: "Jetzt wird aus deinem Schnitt ein echter BH.",
    contents: [
      "Materialien und Schnittteile vorbereiten",
      "Spitze und elastische Stoffe verarbeiten",
      "BH-Teile zusammennähen",
      "Gummis, Träger und Verschlüsse verarbeiten",
      "Bügelband und gegebenenfalls Bügel einsetzen",
      "Geeignete Nähmaschinenstiche verwenden",
      "Den BH anprobieren und die Passform beurteilen",
      "Fragen und typische Nähprobleme gemeinsam lösen",
    ],
    goal: "Du kannst die Fertigung deines eigenen BHs nachvollziehen und selbstständig weiterarbeiten.",
    transparency:
      "Wir zeigen dir den Weg zu deinem selbstgenähten BH – Schritt für Schritt und in deinem Tempo. Schnittanpassung, Probecup und Passformkontrolle brauchen unterschiedlich viel Zeit.",
  },
];

/** Bewusst ohne Preise: die kommen später aus dem Shop. */
export const MATERIALIERS = [
  {
    title: "Maß-Kit",
    text: "Für das Ausmessen und die Vorbereitung des Probe-BHs. Enthält unter anderem Messgummis und Simplex-Probestoff.",
  },
  {
    title: "Passbügel-Set",
    text: "Damit du unterschiedliche Bügelgrößen vergleichen und eine passende Bügelform beziehungsweise Bügelgröße finden kannst.",
  },
  {
    title: "Schnittmuster Rose",
    text: "Das gemeinsame BH-Schnittmuster für die SEW A WEEK.",
  },
  {
    title: "BH-Stoff- und Kurzwarenpaket",
    text: "Passend zusammengestellte Materialien für den BH – je nach Paket Spitze, Lycra, Powernet, Körbchenfutter, Gummis, Träger und Verschluss.",
  },
  {
    title: "Nähzubehör",
    text: "Passendes Polyester-Nähgarn und Super-Stretch-Nadeln sowie deine vorhandenen Nähwerkzeuge.",
  },
] as const;

export const WEGE = [
  {
    title: "Ich brauche alles.",
    text: "Du wählst ein zusammengestelltes Komplettpaket für deinen BH und kannst in Ruhe starten.",
  },
  {
    title: "Ich habe schon einiges.",
    text: "Du wählst einzelne Produkte aus und wählst Materialien ab, die du bereits zu Hause hast.",
  },
  {
    title: "Ich bin schon ausgestattet.",
    text: "Du nähst mit deinen eigenen geeigneten Materialien und nimmst kostenlos an der SEW A WEEK teil.",
  },
] as const;

export const KURS_THEMEN = [
  "Maßnehmen",
  "Bügel auswählen",
  "Stoffe und Kurzwaren kennenlernen",
  "Schnittmuster vorbereiten",
  "Schnitt anpassen",
  "Probe-BH nähen",
  "Passform überprüfen",
  "BH fertig nähen",
] as const;

export const VORTEILE = [
  { title: "Gemeinsam statt allein", text: "Du sitzt nicht allein vor einer Anleitung und fragst dich, was du jetzt machen sollst." },
  { title: "Fragen stellen", text: "Du kannst fragen, wann immer du nicht weiterweißt – auch zu deiner eigenen Passform." },
  { title: "Direkt ausprobieren", text: "Wir arbeiten am selben Projekt und probieren Anpassungen gemeinsam aus." },
  { title: "Im eigenen Tempo", text: "Nach den Live-Terminen arbeitest du mit den Lernmaterialien weiter, wann es dir passt." },
  { title: "Passform verstehen", text: "Du lernst, warum ein BH passt oder nicht passt – nicht nur, wie er zusammengenäht wird." },
  { title: "Freude am eigenen Projekt", text: "Am Ende hältst du einen BH in den Händen, den du selbst zugeschnitten und genäht hast." },
] as const;

export const WAITLIST_CTA = "ICH MÖCHTE MICH FÜR 0 € AUF DIE WARTELISTE SETZEN";
export const START_ANNOUNCEMENT = `Die nächste Runde startet ${CURRENT_EDITION.startWindow.label}.`;
export const JOURNEY = [
  { no: "01", title: "Dein Körper", intro: "Zuerst verstehen wir deinen Körper und die Grundlagen der Passform:", items: ["wie BH-Passform funktioniert", "welche Maße wir brauchen", "wie du dich richtig misst", "wie du deinen passenden Bügel findest", "wie wir deine Ausgangsgröße bestimmen"], footer: "Du brauchst noch keine Materialien. Nur dich, etwas zum Mitschreiben und optional einen Mocktail." },
  { no: "02", title: "Dein Schnitt", intro: "Jetzt kennen wir deinen Körper. Also kümmern wir uns um deinen Schnitt:", items: ["Ausgangsgröße bestimmen", "deine Maße übertragen", "notwendige Anpassungen vornehmen", "den Schnitt verstehen", "ein Probe-Cup nähen", "die Passform beurteilen"], footer: "Der Schnitt passt sich an DICH an. Nicht andersherum." },
  { no: "03", title: "Dein BH", intro: "Und jetzt wird genäht. Schritt für Schritt entsteht dein eigener BH:", items: ["Spitze · Stoff", "Gummis · Bügel", "Träger · Verschluss", "alles gemeinsam zusammensetzen"], footer: "Und am Ende kannst du sagen: ICH HABE EINEN BH GENÄHT." },
];
export const FAQ = [
  { q: "Wann startet die SEW A WEEK?", a: `${START_ANNOUNCEMENT} Trage dich auf die Warteliste ein. Sobald es Neuigkeiten zur nächsten SEW A WEEK gibt, erfährst du per E-Mail alles über den Start und den Ablauf.` },
  { q: "Kostet die Teilnahme wirklich nichts?", a: "Ja, die Teilnahme ist für 0 €. Auch der Eintrag auf die Warteliste kostet nichts. Lediglich die Materialien oder das komplette SEW A WEEK-Paket kaufst du bei Bedarf dazu. Du kannst aber auch mit deinen eigenen Materialien nähen. Ein Kauf der Materialien ist also keine Bedingung, um an der SEW A WEEK teilnehmen zu dürfen." },
  { q: "Muss ich vorher Material bestellen?", a: "Nein. Für Abend eins brauchst du keinerlei Material. Erst danach entscheidest du, was dir noch fehlt, und kannst über den geheimen Link, den wir dir nach dem ersten Abend per Mail zusenden, bei Bedarf deine Materialien bestellen." },
  { q: "Ich habe noch nie einen BH genäht. Kann ich trotzdem teilnehmen?", a: "Unbedingt. Genau dafür ist die SEW A WEEK gedacht, denn BH-Nähen ist keine Königsdisziplin, sondern nur Logik in einen Ablauf gepackt, und genau den werde ich mit dir teilen." },
  { q: "Ich habe bereits einen BH genäht. Kann ich trotzdem teilnehmen?", a: "Auf jeden Fall, denn Übung macht den Meister, und ich bin mir sicher, auch du nimmst von SEW A WEEK etwas für deine nächsten BH-Projekte mit." },
  { q: "Brauche ich eine besondere Nähmaschine?", a: "Nein. Für dein erstes BH-Näh-Projekt reicht grundsätzlich eine normale Haushaltsnähmaschine mit den Grundstichen: Geradstich, Zickzackstich und optional dem Haifischstich (Stretchstich)." },
  { q: "Ich kenne meine BH-Größe nicht.", a: "Perfekt. Ich bin Dessous-Schneiderin und Designerin und kenne sie bis heute nicht. Beim ersten Abend sprechen wir ganz genau darüber, wie wir Maße und Ausgangsgröße für unser BH-Näh-Projekt bestimmen. Denn bei uns gibt es nicht die Standard-BH-Größen der Industrie, sondern nur deine eigenen, an die wir deinen BH anpassen." },
  { q: "Muss ich meine Brust vor anderen Teilnehmerinnen zeigen?", a: "Nein, definitiv nicht! Uns ist deine Privatsphäre sehr wichtig, deshalb gilt: Persönliche Fragen und wie viel du von dir im Live-Abend zeigen möchtest, entscheidest du selbst." },
  { q: "Nähen wir einen BH mit oder ohne Bügel?", a: "Bei der SEW A WEEK nähen wir einen BH mit Bügel. Natürlich bleibt es dir überlassen, ob du das Bügelband einfach leer lässt und auf den Bügel verzichtest. Ich kann dir nur empfehlen, dennoch einmal den BH mit Bügel zu nähen. Aus eigener Erfahrung weiß ich, dass du einen gekauften Bügel-BH niemals mit einem selbstgenähten Bügel-BH vergleichen kannst. Dazwischen liegen Welten, aber überleg dir selbst, wie mutig du sein möchtest." },
] as const;
