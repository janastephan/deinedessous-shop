import adventskalenderImage from "@/assets/special-adventskalender.jpg";
import goldSilberImage from "@/assets/special-gold-silber.jpg";
import valentinstagImage from "@/assets/special-valentinstag.jpg";
import mamaTochterImage from "@/assets/special-mama-tochter.jpg";
import sewWeekImage from "@/assets/special-sew-a-week.jpg";

/**
 * Seasonal specials collected under "Specials" in the menu.
 * Nothing here is real yet: dates, contents and prices are deliberately missing and
 * listed as open questions, so the pages never promise something Jana has not decided.
 * The pictures are generated stand-ins and have to be replaced with real photos.
 */
export interface Special {
  slug: string;
  title: string;
  /** Short honest line under the title in the big button – no invented contents. */
  teaser: string;
  /** Square picture shown in front of the text. */
  image: string;
  imageAlt: string;
  /** Where the button leads: the special's own page, or a route of its own. */
  to?: "/adventskalender" | "/sew-a-week";
  /** What Jana still has to supply before this special can go live. */
  open: string[];
}

export const SPECIALS: Special[] = [
  {
    slug: "sew-a-week",
    title: "Sew a Week",
    teaser: "Eine Woche ein BH: Dein Körper, Dein Schnitt, Dein BH.",
    image: sewWeekImage,
    imageAlt: "Beispielbild: Schnittmuster, bordeauxfarbene Spitze, Garn und ein fertiges BH-Oberteil auf hellem Leinen",
    to: "/sew-a-week",
    open: [
      "Welche Schnitte für Sew a Week zur Auswahl stehen.",
      "Ob Materialien im kostenlosen Zugang enthalten sind oder dazu bestellt werden.",
      "Wann der Zugang startet und wie lange er bleibt.",
    ],
  },
  {
    slug: "adventskalender",
    title: "Adventskalender",
    teaser: "Türchen für Türchen durch den Dezember – Inhalt, Anzahl und Termin stehen noch fest.",
    image: adventskalenderImage,
    imageAlt: "Beispielbild: kleiner Adventskalender aus kleinen Stoff-Schubladen in Creme, Rosé und Bordeaux",
    to: "/adventskalender",
    open: [
      "Wie viele Türchen es gibt und was hinter jedem einzelnen steckt.",
      "Ob der Kalender aus Materialproben, Stoffstücken, kleinen Schnitten oder täglichen Tipps besteht.",
      "Preis, Verkaufsfrist und ob es eine Auflage gibt.",
    ],
  },
  {
    slug: "gold-trifft-silber",
    title: "Gold trifft Silber",
    teaser: "Zwei Farben, ein Projekt – Farben, Inhalt und Termin stehen noch fest.",
    image: goldSilberImage,
    imageAlt: "Beispielbild: zwei Spitzenstoffe mit goldenen und silbernen Fäden nebeneinander auf hellem Leinen",
    open: [
      "Welche Farben und Materialien für Gold trifft Silber zusammenkommen.",
      "Ob es ein einmaliger Termin oder ein Zeitraum ist.",
      "Was enthalten ist und was das Special kostet.",
    ],
  },
  {
    slug: "valentinstagsgruss",
    title: "Valentinstagsgruß",
    teaser: "Zum Verschenken oder Selbstbehalten – Zeitraum, Inhalt und Preis stehen noch fest.",
    image: valentinstagImage,
    imageAlt: "Beispielbild: Oberteil aus bordeauxfarbener Spitze auf hellem Leinen neben einer kleinen Karte und einer Schleife",
    open: [
      "Welcher Zeitraum für den Valentinstagsgruß geplant ist.",
      "Ob verschenkt wird: Schnittmuster, Materialpaket oder ein fertiges Stück.",
      "Preis, Frist für die Bestellung und wie der Versand läuft.",
    ],
  },
  {
    slug: "mama-und-tochter",
    title: "Mama & Tochter Zeit",
    teaser: "Gemeinsam nähen – für wen, wie lange und zu welchem Preis steht noch fest.",
    image: mamaTochterImage,
    imageAlt: "Beispielbild: zwei Händepaare nähen gemeinsam Spitze an einem Tisch mit Garn und Schere",
    open: [
      "Für wen das Angebot gedacht ist und ob beide dasselbe Stück nähen.",
      "Wie lange die gemeinsame Zeit dauert und ob sie vor Ort oder online stattfindet.",
      "Preis, Gruppengröße und welche Materialien dabei sind.",
    ],
  },
];

export const getSpecial = (slug: string) => SPECIALS.find((s) => s.slug === slug);
