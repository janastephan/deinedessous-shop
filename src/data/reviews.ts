import type { Product } from "@/data/types";

export interface ProductReview {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  text: string;
  date: string; // ISO-Datum
}

// Testbewertungen als Beispiele: feste Pools nach Materialtyp, jedes Produkt
// bekommt deterministisch drei davon. Ersetzbar, sobald echte Bewertungen da sind.
const PATTERN_REVIEWS: ProductReview[] = [
  { author: "Miriam K.", rating: 5, title: "Anleitung super verständlich", text: "Die Schritt-für-Schritt-Anleitung ist so klar, dass ich mich das erste Mal traute, Spitze zu verarbeiten. Der BH passt beim ersten Versuch.", date: "2026-08-12" },
  { author: "Lena S.", rating: 4, title: "Schöner Schnitt, gute Erklärung", text: "Der Schnitt sitzt toll. Beim Bandlauf hätte ich mir eine Zeichnung mehr gewünscht, insgesamt aber sehr rund.", date: "2026-09-02" },
  { author: "Anja P.", rating: 5, title: "Endlich ein BH, der passt", text: "Ich habe die Anleitung genau befolgt und mein erster selber genähter BH sitzt besser als so mancher gekaufte.", date: "2026-09-21" },
  { author: "Sofie R.", rating: 4, title: "Gut erklärt, auch für Anfängerinnen", text: "Als Nähneuling war ich unsicher, aber die Anleitung führt in kleinen Schritten. Nächstes Mal nähe ich die Körbchen mit Bügeln.", date: "2026-07-30" },
  { author: "Claudia B.", rating: 5, title: "Wird mein Standard-Schnitt", text: "Ich nähe ihn inzwischen zum dritten Mal. Die Passform stimmt nach dem ersten Anpassen einfach – sehr empfehlenswert.", date: "2026-08-25" },
  { author: "Nora T.", rating: 5, title: "Tolles Sew-Along-Erlebnis", text: "Mit dem Muster und den Tipps aus der Anleitung habe ich mehr geschafft als gedacht. Der nächste ist schon geplant.", date: "2026-09-14" },
];

const FABRIC_REVIEWS: ProductReview[] = [
  { author: "Katrin M.", rating: 5, title: "Angenehme Qualität", text: "Der Stoff fühlt sich hochwertig an und lässt sich gut verarbeiten. Toll, dass es ihn meterweise gibt.", date: "2026-08-19" },
  { author: "Julia H.", rating: 4, title: "Läuft gut durch die Maschine", text: "Kein Verrutschen beim Nähen, die Naht liegt schön flach. Farbe ist so wie abgebildet.", date: "2026-09-08" },
  { author: "Miriam K.", rating: 5, title: "Für Spitzen-Einsteigerinnen ideal", text: "Ich hatte Angst, die Spitze zu zerreißen – gar kein Problem. Dehnt sich schön mit und hält beim Anprobieren.", date: "2026-07-22" },
  { author: "Lena S.", rating: 5, title: "Weiche Spitze, saubere Kante", text: "Die Blümchen laufen gerade, die Kante lässt sich sauber abschneiden. Wirkt im fertigen BH edel.", date: "2026-08-30" },
  { author: "Anja P.", rating: 4, title: "Toller Tragekomfort", text: "Fühlt sich auf der Haut weich an, nach dem Waschen ohne Verzug. Note: vor der ersten Naht waschen!", date: "2026-09-17" },
  { author: "Sofie R.", rating: 5, title: "Perfekt für mein Set", text: "Passfarbe zu meinem BH-Projekt gefunden, Mengenangabe im Projekt stimmte exakt.", date: "2026-08-05" },
];

const ELASTIC_REVIEWS: ProductReview[] = [
  { author: "Claudia B.", rating: 5, title: "Guter Halt", text: "Der Gummi hält, ohne einzuschneiden. Deutung der Längenangaben war einfach – passt genau auf mein Projekt.", date: "2026-08-14" },
  { author: "Nora T.", rating: 4, title: "Stabil und weich", text: "Lässt sich leicht verarbeiten, die Kante bleibt flach. Nach ein paar Waschgängen noch in Form.", date: "2026-09-11" },
  { author: "Katrin M.", rating: 5, title: "Wie beschrieben", text: "Breite und Elastizität genau wie angegeben. Bestelle beim nächsten BH direkt wieder.", date: "2026-07-28" },
  { author: "Julia H.", rating: 5, title: "Angenehm auf der Haut", text: "Kein Kratzen, trotz fester Elastizität. Sitzt nach einem ganzen Tag noch bequem.", date: "2026-08-22" },
  { author: "Miriam K.", rating: 4, title: "Gut verarbeitbar", text: "Mit Zickzack-Stich gut einnähen, dann hält er sauber. Minuspunkt: Farbpalette könnte größer sein.", date: "2026-09-19" },
  { author: "Lena S.", rating: 5, title: "Wichtiger Bestandteil meines BH", text: "Ohne diesen Gummi sitzt kein BH gut – der hier ist sein Geld wert.", date: "2026-08-08" },
];

const HARDWARE_REVIEWS: ProductReview[] = [
  { author: "Anja P.", rating: 5, title: "Sauber verarbeitet", text: "Keine Grate, der Haken schließt satt. Passt zu den Trägern meines Projekts ohne Basteln.", date: "2026-08-17" },
  { author: "Sofie R.", rating: 4, title: "Praktische Lösung", text: "Verstellung des Trägers funktioniert reibungslos. Wünsche mir noch eine Farbe mehr, sonst top.", date: "2026-09-05" },
  { author: "Claudia B.", rating: 5, title: "Passt genau", text: "Maße und Passung wie beschrieben. Mehrere Reihen sind wirklich praktisch, wenn der Umfang schwankt.", date: "2026-08-02" },
  { author: "Nora T.", rating: 5, title: "Sieht edel aus", text: "Der Metall-Look wirkt hochwertiger als erwartet. Schließen sich leicht und sicher.", date: "2026-07-25" },
  { author: "Katrin M.", rating: 4, title: "Funktioniert zuverlässig", text: "Bislang kein Ausreißen, Ringe und Schieber halten fest. Verarbeitungsspuren minimal.", date: "2026-09-13" },
  { author: "Julia H.", rating: 5, title: "Gute Passgenauigkeit", text: "Die Gummis passen ohne Nachjustieren in die Ringe. Genau das, was man sich wünscht.", date: "2026-08-28" },
];

const TRIM_REVIEWS: ProductReview[] = [
  { author: "Miriam K.", rating: 5, title: "Hübsches Detail", text: "Die Schleife sieht an meinem BH viel edler aus als erwartet. Lässt sich gut anbringen.", date: "2026-08-11" },
  { author: "Lena S.", rating: 4, title: "Schönes Highlight", text: "Kleines Detail, große Wirkung. Sitzt nach dem Waschen noch fest.", date: "2026-09-01" },
  { author: "Anja P.", rating: 5, title: "Macht mein Set besonders", text: "Die Verzierung hebt meinen selbstgenähten BH von der Kaufware ab. Immer wieder gerne.", date: "2026-08-20" },
  { author: "Sofie R.", rating: 4, title: "Zarte Qualität", text: "Wirkt zart, ist aber widerstandsfähig genug für den Alltag. Farbauswahl gefällt mir.", date: "2026-07-27" },
  { author: "Claudia B.", rating: 5, title: "Toller Blickfang", text: "Fällt genau richtig ins Auge, ohne aufdringlich zu sein. Wird bei mir öfter verbaut.", date: "2026-08-31" },
  { author: "Nora T.", rating: 5, title: "Schnelle Lieferung, Top-Qualität", text: "Kam schnell an und hat mein Projekt abgerundet. Gerne wieder.", date: "2026-09-16" },
];

const WIRE_REVIEWS: ProductReview[] = [
  { author: "Katrin M.", rating: 5, title: "Bequem im Alltag", text: "Die Bügel biegen sich nicht dauerhaft und stützen den Busen gut. Größe passte auf Anhieb.", date: "2026-08-15" },
  { author: "Julia H.", rating: 4, title: "Stabile Form", text: "Nach dem Waschen blieben die Bügel in Form. Passform entsprechend der Tabelle korrekt.", date: "2026-09-03" },
  { author: "Miriam K.", rating: 5, title: "Genau die richtige Größe", text: "Ich habe mich nach der Größentabelle gerichtet – Sitz perfekt, kein Drücken am Brustbein.", date: "2026-07-31" },
  { author: "Lena S.", rating: 5, title: "Wie im Nähkurs erklärt", text: "Die Bügel halten ihre Form im Trägerband. Mein erster Bügel-BH sitzt wunderbar.", date: "2026-08-24" },
  { author: "Anja P.", rating: 4, title: "Gute Unterstützung", text: "Für größere Körbchen die richtige Wahl. Ende der Bügel ist gut gefasst, keine scharfe Kante.", date: "2026-09-10" },
  { author: "Sofie R.", rating: 5, title: "Empfehlenswert", text: "Bügel fühlen sich wertig an. Verarbeiten mit dem Bügelband war einfach.", date: "2026-08-07" },
];

const GENERIC_REVIEWS: ProductReview[] = [
  { author: "Katrin M.", rating: 5, title: "Gute Qualität", text: "Fühlt sich hochwertig an und lässt sich gut verarbeiten. Passt genau auf mein Projekt.", date: "2026-08-16" },
  { author: "Julia H.", rating: 4, title: "Wie beschrieben", text: "Maße und Aussehen wie in der Beschreibung. Wird beim nächsten Set wieder bestellt.", date: "2026-09-06" },
  { author: "Miriam K.", rating: 5, title: "Wichtiges Detail", text: "Kleine Zutat, großer Effekt am fertigen BH. Sehr zufrieden.", date: "2026-07-29" },
  { author: "Lena S.", rating: 5, title: "Immer wieder gerne", text: "Bereits zweite Bestellung, Qualität konstant gut. Lieferservice klappt zuverlässig.", date: "2026-08-26" },
  { author: "Anja P.", rating: 4, title: "Preis-Leistung stimmt", text: "Gutes Material für den Preis. Für meinen nächsten BH bereits gemerkt.", date: "2026-09-18" },
  { author: "Nora T.", rating: 5, title: "Perfekt ergänzt", text: "Hat mein Projekt wunderbar abgerundet. Anleitung und Material harmonieren.", date: "2026-08-09" },
];

const FLAVOR: Record<string, ProductReview[]> = {
  schnittmuster: PATTERN_REVIEWS,
  spitze: FABRIC_REVIEWS,
  lycra: FABRIC_REVIEWS,
  powernet: FABRIC_REVIEWS,
  charmeuse: FABRIC_REVIEWS,
  cupfutter: FABRIC_REVIEWS,
  klebecharmeuse: FABRIC_REVIEWS,
  laminat: FABRIC_REVIEWS,
  unterbrustgummi: ELASTIC_REVIEWS,
  velourgummi: ELASTIC_REVIEWS,
  traegergummi: ELASTIC_REVIEWS,
  waeschegummi: ELASTIC_REVIEWS,
  falzgummi: ELASTIC_REVIEWS,
  buegelband: ELASTIC_REVIEWS,
  verschluesse: HARDWARE_REVIEWS,
  "ringe-schieber": HARDWARE_REVIEWS,
  buegel: WIRE_REVIEWS,
  schleifen: TRIM_REVIEWS,
  roeschen: TRIM_REVIEWS,
  charms: TRIM_REVIEWS,
};

function hash(id: string) {
  return [...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
}

/** Drei feste Testbewertungen pro Produkt (deterministisch aus dem Kategorien-Pool). */
export function reviewsForProduct(product: Product): ProductReview[] {
  const pool = FLAVOR[product.category] ?? GENERIC_REVIEWS;
  const h = hash(product.id);
  const reviews: ProductReview[] = [];
  const seen = new Set<number>();
  for (let i = 0; reviews.length < 3; i++) {
    const idx = (h + i * 2) % pool.length;
    if (seen.has(idx)) continue;
    seen.add(idx);
    reviews.push(pool[idx]!);
  }
  return reviews;
}

export function averageRating(reviews: ProductReview[]): number {
  if (reviews.length === 0) return 0;
  return Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;
}
