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
      cta: "Kostenlos auf die Warteliste ❤️",
      hint: "Kostenlose Teilnahme. Keine Kaufverpflichtung.",
    };
  }

  return {
    mode: "warteliste",
    statusLabel: "Nächster Termin noch nicht bekannt",
    headline: "Der nächste Durchgang wird gerade geplant.",
    text: "Sobald die drei Termine feststehen, bekommst du von uns eine E-Mail – unverbindlich und ohne dass du etwas kaufen musst.",
    cta: "Kostenlos auf die Warteliste ❤️",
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

export const FAQ = [
  {
    q: "Ist die SEW A WEEK wirklich kostenlos?",
    a: "Ja. Die Teilnahme an den Live-Terminen kostet 0 €. Nur Schnittmuster und Materialien, die du gegebenenfalls benötigst, sind kostenpflichtig.",
  },
  {
    q: "Muss ich schon einmal einen BH genäht haben?",
    a: "Nein. Du solltest allerdings grundlegende Erfahrungen mit deiner Nähmaschine haben.",
  },
  {
    q: "Brauche ich eine spezielle Nähmaschine?",
    a: "Nein. Eine normale Haushaltsnähmaschine mit geeigneten Gerad- und Zickzackstichen ist grundsätzlich ausreichend.",
  },
  {
    q: "Was passiert, wenn ich nicht live dabei sein kann?",
    a: "Die Theorie und allgemeine Erklärungen sollen aufgezeichnet werden. Persönliche Fragen und individuelle Passformbesprechungen werden nicht aufgezeichnet. Die genaue Verfügbarkeit der Aufzeichnungen geben wir jeweils vor dem Event bekannt.",
  },
  {
    q: "Muss ich die Materialien bei euch kaufen?",
    a: "Nein. Du darfst mit eigenen geeigneten Materialien teilnehmen.",
  },
  {
    q: "Welchen BH nähen wir?",
    a: "Unser gemeinsames Projekt ist Rose.",
  },
  {
    q: "Was ist, wenn mein BH nach einer Woche noch nicht fertig ist?",
    a: "Das ist völlig in Ordnung. Jeder Körper und jede Schnittanpassung sind unterschiedlich. Du kannst mit den Lernmaterialien in deinem eigenen Tempo weiterarbeiten.",
  },
  {
    q: "Kann ich auch ein passendes Höschen nähen?",
    a: "Passende Höschen-Projekte sind eine schöne Ergänzung. Sie gehören nicht automatisch zu den drei Kernterminen der SEW A WEEK.",
  },
  {
    q: "Bekomme ich Unterstützung bei der Größenauswahl?",
    a: "Die Größenauswahl und das Vermessen sind wichtige Inhalte des ersten Termins. Zusätzliche Hinweise und Hilfen stellen wir auf der Projektseite bereit.",
  },
  {
    q: "Wie bekomme ich den Zoom-Link?",
    a: "Nach deiner Anmeldung erhältst du die Veranstaltungsinformationen per E-Mail. Den Zugangslink senden wir rechtzeitig vor den jeweiligen Terminen.",
  },
] as const;
