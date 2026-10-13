import guideBra from "@/assets/rose-sewing.jpg";
import guidePanty from "@/assets/panty-cream.jpg";
import guideSet from "@/assets/set-black.jpg";
import guideBox from "@/assets/naehbox.jpg";

export type GuideStep = { title: string; text: string };

export type Guide = {
  slug: string;
  /** Label used in the menus and headings, e.g. "BH" or "Höschen". */
  label: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Category key in MENU_PROJECTS – used for the "Alle …-Projekte" link. */
  category: string;
  steps: GuideStep[];
};

export const GUIDES: Guide[] = [
  {
    slug: "bh",
    label: "BH",
    intro:
      "Neun Schritte vom ersten Maß bis zum fertigen Stück. Du musst nicht alles auf einmal können – jeder Schritt baut auf dem vorigen auf.",
    image: guideBra,
    imageAlt: "Näharbeit an einem BH aus rosa Spitze",
    category: "bhs",
    steps: [
      { title: "Maß nehmen und Größe wählen", text: "Unterbrustweite und Brustumfang messen, dann die passende Größengruppe im Schnittmuster auswählen." },
      { title: "Schnittmuster und Materialien zusammenstellen", text: "Schnitt wählen, Materialliste prüfen, Farben und Mengen anpassen – alles, was du schon hast, bleibt draußen." },
      { title: "Stoffe zuschneiden", text: "Spitze, Lycra und Powernet im Fadenlauf zuschneiden; die Teile mit Markierungen versehen." },
      { title: "Cups nähen", text: "Cupteile aneinander nähen, Nähte mit Bügelband oder Powernet stabilisieren und glatt bügeln." },
      { title: "Bügelband und Bügel einsetzen", text: "Bügelband an der Cupkante festnähen, Bügel einschieben und fixieren." },
      { title: "Steg und Rückteil verbinden", text: "Mittelsteg setzen, Powernet-Rückteil und Unterbrustgummi annähen." },
      { title: "Träger anbringen", text: "Trägergummi in Länge und Position festnähen, dabei die Vorderkante sauber einfassen." },
      { title: "Verschluss schließen", text: "BH-Verschluss und Ringe annähen, Träger mit Schiebern verstellbar machen." },
      { title: "Anprobieren und nachjustieren", text: "Sitz prüfen: Unterbrustgummi waagerecht, Bügel liegt am Brustkorb an, nichts schneidet ein." },
    ],
  },
  {
    slug: "hoeschen",
    label: "Höschen",
    intro:
      "Sieben Schritte – und das schnellste Stück Wäsche, das du selbst genäht hast. Der Hüftumfang entscheidet über die Größe, der Bund darüber, wie bequem es sitzt.",
    image: guidePanty,
    imageAlt: "Helbes Höschen aus Spitze auf hellem Untergrund",
    category: "hoeschen",
    steps: [
      { title: "Maß nehmen und Größe wählen", text: "Hüftumfang an der stärksten Stelle und Bundumfang dort messen, wo der Bund später sitzt – die Größe richtet sich nach dem Hüftumfang." },
      { title: "Schnittmuster und Materialien zusammenstellen", text: "Schnitt wählen, Hauptstoff (Trikot oder Charmeuse), Spitze für die Kanten, Wäschegummi und Zwickelstoff zusammenlegen." },
      { title: "Teile zuschneiden", text: "Vorder- und Rückteil im Fadenlauf zuschneiden, Zwickel aus einem Stück Saumstoff oder Baumwolle ausschneiden." },
      { title: "Zwickel einsetzen", text: "Zwickel rechts auf rechts an Vorder- und Rückteil nähen, beide Nähten offen lassen und die Kanten sauber versäubern." },
      { title: "Seitennähte schließen", text: "Vorder- und Rückteil an den Seitennähten aufeinander nähen und die Wendeöffnung schließen." },
      { title: "Wäschegummi annähen", text: "Gummi in vier gleichen Abschnitten anstecken, gleichmäßig gedehnt festnähen – am Bund etwas stärker als an den Beinausschnitten." },
      { title: "Anprobieren und nachjustieren", text: "Sitzt der Bund ohne einzuschneiden, rutscht nichts, liegt das Gummi flach? Dann ist es fertig – wenn nicht, Bundspannung leicht ändern." },
    ],
  },
  {
    slug: "body",
    label: "Body",
    intro:
      "Ein Body ist im Grunde BH und Höschen in einem Stück. Acht Schritte, in derselben Reihenfolge wie bei den beiden Einzelstücken.",
    image: guideBox,
    imageAlt: "Offene Nähbox mit Stoffstücken, Schnittmuster, Schere, Garn und Maßband",
    category: "body",
    steps: [
      { title: "Maß nehmen und Größe wählen", text: "Unterbrustweite, Brustumfang und Hüftumfang messen. Liegen die Werte weit auseinander, wird oben eine Gruppe und unten eine Gruppe gewählt." },
      { title: "Schnittmuster und Materialien zusammenstellen", text: "Body-Schnitt wählen, dazu Körbchenfutter, Powernet, Hauptstoff, Wäschegummi, Velourgummi, Verschluss, Ringe und Schieber." },
      { title: "Teile zuschneiden", text: "Alle Teile im Fadenlauf zuschneiden und die Markierungen für Cups, Mittelsteg und Schrittpunkt übertragen." },
      { title: "Cups nähen", text: "Cupteile verbinden, mit Futter oder Powernet stabilisieren und die Kanten für das Bügelband vorbereiten." },
      { title: "Vorderteil mit Höschen verbinden", text: "Cups und Vorderteil an das Höschen nähen, dabei den Schrittbereich mit Zwickel und Gummiband ausarbeiten." },
      { title: "Rückteil und Verschluss ansetzen", text: "Rückteil aus Powernet annähen, Unterbrustgummi und BH-Verschluss befestigen." },
      { title: "Ausschnitte und Träger einfassen", text: "Halsausschnitt und Armausschnitte mit Velourgummi oder Paspel einfassen, Trägergummi in der passenden Länge anbringen." },
      { title: "Anprobieren und nachjustieren", text: "Im Stehen und Sitzen prüfen: Der Schritt darf spannen, der Ausschnitt darf nicht abstehen, die Träger müssen verstellbar bleiben." },
    ],
  },
  {
    slug: "bikini",
    label: "Bikini",
    intro:
      "Zwei Teile, ein Stoff: Der Bikini kombiniert den BH-Oberteil mit einem Höschen. Sechs Schritte, wenn du die beiden Grundstücke schon kennst.",
    image: guideBox,
    imageAlt: "Offene Nähbox mit Stoffstücken, Schnittmuster, Schere, Garn und Maßband",
    category: "bikini",
    steps: [
      { title: "Maß nehmen und Größe wählen", text: "Unterbrustweite, Brustumfang und Hüftumfang messen – Oberteil und Höschen bekommen jeweils ihre eigene Größe." },
      { title: "Schnittmuster und Materialien zusammenstellen", text: "Bikini-Stoff (chlorwasserfest oder Futterstoff), Powernet oder Futter für die Cups, Trägergummi, Verschluss, Ringe und Schieber." },
      { title: "Teile zuschneiden", text: "Für beide Teile zuschneiden und alle Markierungen setzen – gleiche Farbe für beide Teile hält das Set zusammen." },
      { title: "Oberteil nähen", text: "Cups formen, mit Bügelband oder ohne Bügel verarbeiten, Träger annähen und den Verschluss schließen." },
      { title: "Höschen nähen", text: "Zwickel einsetzen, Seitennähte schließen und die Kanten mit Wäschegummi oder Paspel einfassen." },
      { title: "Anprobieren und nachjustieren", text: "Im Wasser testen: Der Stoff muss sich schwer anfühlen dürfen, aber nichts darf verrutschen – Träger und Bund nachspannen." },
    ],
  },
  {
    slug: "badeanzug",
    label: "Badeanzug",
    intro:
      "Ein Einteiler braucht mehr Futter als ein Bikini, damit er im Wasser seine Form behält. Sieben Schritte, mit denselben Grundtechniken wie BH und Body.",
    image: guideBox,
    imageAlt: "Offene Nähbox mit Stoffstücken, Schnittmuster, Schere, Garn und Maßband",
    category: "badeanzug",
    steps: [
      { title: "Maß nehmen und Größe wählen", text: "Unterbrustweite, Brustumfang, Hüftumfang und die Rumpflänge von der Schulter bis zum Schritt messen – die Länge entscheidet über die Größe mit." },
      { title: "Schnittmuster und Materialien zusammenstellen", text: "Badeanzug-Schnitt, Oberstoff und Futter, Powernet für den Vorderteil, Wäschegummi, Velourgummi, Verschluss und Trägergummi." },
      { title: "Teile zuschneiden", text: "Oberstoff und Futter doppelt zuschneiden, Markierungen für Cups, Taille und Schritt übertragen." },
      { title: "Vorderteil und Cups nähen", text: "Cups formen und zwischen Futter und Oberstoff fassen, Mittelsteg setzen und das Bügelband festnähen." },
      { title: "Rückteil und Seitenteile verbinden", text: "Rückteil aus Oberstoff und Futter annähen, Seitennähte schließen und den Verschluss an der Rückkante befestigen." },
      { title: "Ausschnitte und Beinausschnitt gummieren", text: "Halsausschnitt, Armausschnitte und Beinausschnitt mit gedehntem Wäschegummi einfassen, damit nichts ausleiert." },
      { title: "Anprobieren und nachjustieren", text: "Im Stehen und Vorbeugen prüfen: Der Ausschnitt darf nicht klaffen, der Schritt darf nicht spannen, der Stoff darf nicht blähen." },
    ],
  },
  {
    slug: "set",
    label: "Set",
    intro:
      "Ein Set sind zwei Teile aus einem Stoff. Am einfachsten nähst du erst das Höschen – dann weißt du, wie der Stoff sich führt, und der BH fällt leichter.",
    image: guideSet,
    imageAlt: "Schwarzes Set aus BH und Höschen",
    category: "sets",
    steps: [
      { title: "Maß nehmen und beide Teile planen", text: "BH-Maße und Höschengröße festlegen, dann die Materialien für beide Teile in derselben Farbe zusammenstellen." },
      { title: "Schnittmuster und Materialien zusammenstellen", text: "BH- und Höschen-Schnitt wählen, Mengen addieren – vom Hauptstoff immer etwas mehr nehmen, damit beide Teile zusammenpassen." },
      { title: "Für beide Teile zuschneiden", text: "Alle Teile nacheinander zuschneiden, Markierungen setzen und die Reste für Zwickel und Verschlüsse aufheben." },
      { title: "Höschen nähen", text: "Zwickel einsetzen, Seitennähte schließen, Bund und Beinausschnitte mit Wäschegummi einfassen." },
      { title: "BH nähen", text: "Cups nähen, Bügelband und Bügel einsetzen, Rückteil und Steg verbinden, Träger und Verschluss anbringen." },
      { title: "Zusammen anprobieren", text: "Beide Teile gemeinsam anziehen und prüfen: gleiche Farbe, gleicher Sitz, keine Kante steht ab – dann ist das Set komplett." },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

/** Lookup by the label used in the category menus ("BH", "Höschen", …). */
export const GUIDE_BY_LABEL: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.label, g]));
