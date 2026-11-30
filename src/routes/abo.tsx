import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BookOpen, Gift, Heart, Scissors, Sparkles, Users, Vote, Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Todo } from "@/components/shop/LegalPage";
import boxImg from "@/assets/club-box.jpg";
import firstImg from "@/assets/first-to-sew.jpg";
import roseImg from "@/assets/rose-hero.jpg";
import pantyImg from "@/assets/panty-cream.jpg";
import setImg from "@/assets/set-black.jpg";
import materialsImg from "@/assets/rose-materials.jpg";
import sewingImg from "@/assets/rose-sewing.jpg";

const DESC =
  "BH-Näh-Abo von Deine Dessous: alle 6 Wochen eine Überraschungsbox mit Stoffen, Spitze und Kurzwaren für 79,90 € – plus FIRST TO SEW und weitere Abo-Vorteile.";

export const Route = createFileRoute("/abo")({
  head: () => ({
    meta: [
      { title: "BH-Näh-Abo – Dessous-Material-Abo | Deine Dessous" },
      { name: "description", content: DESC },
      { property: "og:title", content: "BH-Näh-Abo – Dessous-Material-Abo | Deine Dessous" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboPage,
});

function join() {
  toast("Vorschau – Abo ist noch nicht angebunden", {
    description:
      "Das BH-Näh-Abo kann im Prototyp noch nicht abgeschlossen werden. Es wird nichts bestellt und nichts berechnet. Die Anbindung an Shopify folgt.",
  });
}

function JoinButton({ children, variant = "primary" }: { children: React.ReactNode; variant?: "primary" | "light" }) {
  return (
    <Button
      type="button"
      onClick={join}
      className={
        "inline-flex items-center justify-center h-auto min-h-12 whitespace-normal rounded-full px-8 py-3.5 text-sm font-medium tracking-wide transition hover:opacity-90 " +
        (variant === "primary" ? "bg-primary text-primary-foreground" : "bg-background text-foreground")
      }
    >
      {children}
    </Button>
  );
}

const STEPS = [
  { t: "Mitglied werden", d: "Du entscheidest dich für das BH-Näh-Abo und sicherst dir deine Überraschungsbox alle sechs Wochen." },
  { t: "Wir stellen deine Edition zusammen", d: "Wir wählen die Stoffe, Spitze und passenden Kurzwaren für das jeweilige Dessous-Projekt aus." },
  { t: "Überraschung auspacken", d: "Deine Box kommt zu dir nach Hause und du entdeckst, welches Projekt und welche Materialien diesmal auf dich warten." },
  { t: "Dein Lieblingsstück nähen", d: "Du schnappst dir deine Nähmaschine und machst aus den Materialien etwas ganz Besonderes." },
];

const BOX_ITEMS = [
  "Lycra oder andere passende Dessous-Stoffe",
  "Hochwertige Spitze",
  "Elastische und unelastische Materialien",
  "Abschlussgummis",
  "Trägergummis",
  "Verschlüsse",
  "Ringe und Schieber",
  "Weitere projektbezogene Kurzwaren",
];

const GALLERY = [
  { img: roseImg, t: "Bügel-BH" },
  { img: pantyImg, t: "Höschen" },
  { img: setImg, t: "Dessous-Set" },
  { img: materialsImg, t: "Body" },
  { img: sewingImg, t: "Weitere Dessous-Ideen" },
];

const PERKS = [
  {
    icon: Scissors, img: firstImg, n: "FIRST TO SEW", h: "Du nähst es, bevor es alle anderen können.",
    d: "Neue Deine-Dessous-Schnittmuster erhältst du kostenlos als digitale Vorabversion, bevor sie offiziell in den Shop kommen. Nach der Überarbeitung bekommst du auch die finale Version kostenlos. Neue Schnitte erscheinen, sobald sie bereit sind – ohne garantierte Anzahl pro Jahr.",
  },
  {
    icon: BookOpen, img: sewingImg, n: "CLUB GUIDE", h: "Zu jeder Box ein bisschen mehr Wissen.",
    d: "Über einen QR-Code in deiner Box gelangst du zum digitalen Begleiter deiner Edition: Infos zu Stoffen und Materialien, Verarbeitungstipps, passende Nadeln und Stiche, Inspiration sowie Links zu passenden Schnittmustern und Anleitungen.",
  },
  {
    icon: Sparkles, img: setImg, n: "CLUB FIRST", h: "Neue Stoffe entdecken, bevor es alle anderen tun.",
    d: "Du bekommst 48 Stunden früher Zugang zu ausgewählten neuen Stoffen, Farben, Kollektionen und limitierten Angeboten im Shop. Das gilt für ausgewählte Neuheiten, nicht automatisch für das gesamte Sortiment.",
  },
  {
    icon: Users, img: roseImg, n: "CLUB COMMUNITY", h: "Gemeinsam nähen macht einfach mehr Spaß.",
    d: "In unserer exklusiven Community zeigst du deine fertigen Projekte, tauschst dich mit anderen Abonnentinnen aus, stellst Fragen zu den Editionen und lässt dich inspirieren.",
  },
  {
    icon: Gift, img: materialsImg, n: "CLUB EXTRAS", h: "Manchmal steckt noch ein bisschen mehr in deiner Box.",
    d: "Gelegentlich überraschen wir dich mit kleinen Extras – besondere Labels, Materialproben oder kleine Nähaccessoires. Diese Extras sind freiwillige Überraschungen und nicht Bestandteil jeder Lieferung.",
  },
  {
    icon: Vote, img: pantyImg, n: "CLUB VOTING", h: "Deine Meinung gestaltet unsere nächsten Projekte mit.",
    d: "Du bestimmst bei ausgewählten Entscheidungen mit, etwa welches Schnittmuster wir als Nächstes entwickeln. Die Farben und Materialien der kommenden Boxen bleiben geheim; ein Anspruch auf Umsetzung besteht nicht.",
  },
];

const PRICE_LIST = [
  "Alle sechs Wochen eine Material-Überraschungsbox",
  "Wechselnde Dessous-Projekte",
  "FIRST TO SEW – neue Schnittmuster kostenlos vorab",
  "CLUB GUIDE – digitale Editionsbegleitung",
  "CLUB FIRST – früher Zugang zu ausgewählten Neuheiten",
  "CLUB COMMUNITY – exklusiver Austausch",
  "CLUB VOTING – bei ausgewählten Projekten mitbestimmen",
  "Gelegentliche CLUB EXTRAS",
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: "Was ist das BH-Näh-Abo?", a: <>Ein Stoff- und Material-Abo für alle, die ihre Dessous selbst nähen. Alle sechs Wochen bekommst du eine kuratierte Überraschungsbox mit Stoffen, Spitze und Kurzwaren für ein Dessous-Projekt – dazu exklusive Abo-Vorteile wie FIRST TO SEW.</> },
  { q: "Wie oft bekomme ich eine Box?", a: <>Alle sechs Wochen.</> },
  { q: "Was kostet das Abo?", a: <>79,90 € pro Box, abgerechnet je Box im Abstand von sechs Wochen, zuzüglich gegebenenfalls anfallender Versandkosten (<Todo>Versandkosten noch festlegen</Todo>).</> },
  { q: "Wie viele Boxen muss ich mindestens abnehmen?", a: <>Drei Boxen. Der Gesamtpreis der Mindestabnahme beträgt 239,70 € zuzüglich gegebenenfalls anfallender Versandkosten.</> },
  { q: "Kann ich die Farben selbst auswählen?", a: <>Nein. Jede Edition wird von uns kuratiert und ist eine Überraschung – eine individuelle Farbwahl gibt es nicht.</> },
  { q: "Weiß ich vorher, welches Projekt enthalten ist?", a: <>Nein. Die Projekte wechseln, z. B. BH, Höschen, Dessous-Set oder ein anderes Dessous-Projekt. Du erfährst es beim Auspacken.</> },
  { q: "Ist ein Schnittmuster enthalten?", a: <>Nein, Schnittmuster sind nicht Bestandteil der Box. Über FIRST TO SEW bekommst du als Abonnentin aber neue, für das Abo freigegebene Schnittmuster kostenlos als digitale Vorabversion.</> },
  { q: "Welche Materialien sind in der Box?", a: <>Das hängt von der Edition ab. Je nach Projekt können z. B. Lycra, Spitze, Gummis, Verschlüsse, Ringe, Schieber und weitere Kurzwaren enthalten sein – nicht jede Box enthält alle diese Materialien. Spezielle Werkzeuge und Nähmaschinenzubehör sind nicht automatisch enthalten.</> },
  { q: "Sind die Materialien für meine Größe geeignet?", a: <Todo>Antwort noch festlegen</Todo> },
  { q: "Wann kommt meine erste Box?", a: <Todo>Antwort noch festlegen</Todo> },
  { q: "Wie kann ich mein Abo kündigen?", a: <Todo>Kündigungsbedingungen noch festlegen</Todo> },
  { q: "Was passiert nach den ersten drei Boxen?", a: <Todo>Verlängerungsbedingungen noch festlegen</Todo> },
  { q: "Kann ich eine Lieferung pausieren?", a: <Todo>Antwort noch festlegen</Todo> },
  { q: "Kann ich das Abo auch verschenken?", a: <Todo>Antwort noch festlegen</Todo> },
  { q: "Welche zusätzlichen Vorteile habe ich als Abonnentin?", a: <>FIRST TO SEW, CLUB GUIDE, CLUB FIRST, CLUB COMMUNITY, CLUB VOTING und gelegentliche CLUB EXTRAS.</> },
  { q: "Bekomme ich neue Schnittmuster kostenlos?", a: <>Ja – neue Schnittmuster, die während deiner aktiven Abo-Laufzeit für FIRST TO SEW freigegeben werden, bekommst du kostenlos als Vorab- und später als finale Version. Bereits veröffentlichte Schnittmuster sind nicht automatisch kostenlos enthalten.</> },
  { q: "Wie funktioniert FIRST TO SEW?", a: <>Sobald ein neuer Schnitt für das Abo freigegeben ist, kannst du die digitale Vorabversion herunterladen und in deinem Tempo nähen. Nach Abschluss der Entwicklung bekommst du die finale Version. Neue Schnitte erscheinen nach Entwicklungsstand, nicht zwingend alle sechs Wochen, und ohne garantierte Anzahl pro Jahr.</> },
  { q: "Muss ich Feedback zu neuen Schnittmustern geben?", a: <>Nein. Feedback ist freiwillig und keine Voraussetzung für den Erhalt der Schnittmuster – aber für uns unglaublich wertvoll.</> },
  { q: "Darf ich die Schnittmuster nach meiner Kündigung behalten?", a: <>Ja. Bereits erhaltene digitale Schnittmuster bleiben auch nach einer Kündigung für dich verfügbar.</> },
  { q: "Wie funktioniert die Abo-Community?", a: <>Abonnentinnen bekommen Zugang zu einer exklusiven Community zum Austauschen, Fragen stellen und Projekte zeigen. <Todo>Plattform und Zugang noch festlegen</Todo></> },
  { q: "Kann ich über neue Schnittmuster abstimmen?", a: <>Ja, bei ausgewählten Entscheidungen über CLUB VOTING. Ein Anspruch auf Umsetzung eines bestimmten Vorschlags besteht nicht.</> },
  { q: "Sind in jeder Box zusätzliche Geschenke enthalten?", a: <>Nein. CLUB EXTRAS sind gelegentliche, freiwillige Überraschungen und nicht Bestandteil jeder Lieferung.</> },
  { q: "Wie funktioniert der frühere Zugang zu neuen Stoffen?", a: <>Abonnentinnen erhalten 48 Stunden früher Zugang zu ausgewählten Neuheiten im Shop – nicht automatisch zum gesamten Sortiment.</> },
];

function AboPage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">BH-NÄH-ABO</p>
          <h1 className="mt-3 text-5xl leading-tight lg:text-6xl">Alle 6 Wochen ein neues Dessous-Abenteuer. ❤️</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Du liebst schöne Stoffe, besondere Spitze und dieses Gefühl, wenn aus ein paar Materialien dein nächstes
            Lieblingsstück entsteht? Dann lass dich überraschen.
          </p>
          <p className="mt-4 text-muted-foreground">
            Alle sechs Wochen stellen wir für dich eine neue Dessous-Edition zusammen. Mit wunderschönen Materialien,
            aufeinander abgestimmten Farben und ganz viel Liebe zum Detail. Du weißt vorher nicht, was dich erwartet.
            Aber du kannst dich darauf freuen.
          </p>
          <div className="mt-8"><JoinButton>Jetzt BH-Näh-Abo abschließen</JoinButton></div>
          <ul className="mt-6 space-y-2 text-sm">
            {["Alle 6 Wochen eine neue Überraschung", "Wechselnde Dessous-Projekte", "Liebevoll zusammengestellte Materialien"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{t}</li>
            ))}
          </ul>
        </div>
        <img src={boxImg} width={1280} height={1600} alt="Geöffnete Überraschungsbox mit Stoffen, Spitze und Kurzwaren (Beispielbild)" className="order-1 aspect-[4/5] w-full rounded-2xl object-cover lg:order-2" />
      </section>

      {/* Steps */}
      <section className="bg-card py-16">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <h2 className="text-4xl">So funktioniert das Abo</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="border-t border-border pt-5">
                <span className="font-display text-5xl text-primary">0{i + 1}</span>
                <p className="mt-2 font-display text-2xl leading-snug">{s.t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Box */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <img src={materialsImg} loading="lazy" alt="Stoffe, Spitze und Kurzwaren (Beispielbild)" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        <div>
          <h2 className="text-4xl leading-tight">Was drin ist? Eine Überraschung. Dass es zusammenpasst? Darauf kannst du dich verlassen.</h2>
          <p className="mt-4 text-muted-foreground">Jede Edition ist anders. Je nach Projekt können enthalten sein:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {BOX_ITEMS.map((i) => (
              <li key={i} className="flex gap-2 text-sm"><span className="text-primary">•</span>{i}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted-foreground">
            Die genaue Materialzusammenstellung hängt von der jeweiligen Edition ab – nicht jede Box enthält alle
            aufgezählten Materialien. Schnittmuster sind nicht Bestandteil der Box. Spezielle Werkzeuge und
            Nähmaschinenzubehör sind nicht automatisch enthalten.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        <h2 className="text-4xl">Nicht immer das Gleiche. Sondern immer wieder etwas Neues.</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Heute ein BH. Beim nächsten Mal vielleicht ein wunderschönes Höschen oder ein ganz anderes Dessous-Projekt.
          Mit dem BH-Näh-Abo möchten wir dich inspirieren, neue Materialien auszuprobieren und deine Dessous-Welt
          Stück für Stück zu erweitern.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
          {GALLERY.map((g) => (
            <figure key={g.t} className="group">
              <div className="overflow-hidden rounded-xl">
                <img src={g.img} loading="lazy" alt={`${g.t} (Beispielbild)`} className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="mt-2 font-display text-lg">{g.t}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Mögliche Projektbeispiele – keine garantierte Editionsfolge.</p>
      </section>

      {/* Story */}
      <section className="bg-blush/50 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-4xl leading-tight">Manchmal sind die schönsten Dinge die, mit denen wir nicht gerechnet haben.</h2>
          <div className="mt-6 space-y-3 text-muted-foreground">
            <p>Wir verbringen oft Stunden damit, Stoffe zu vergleichen, Farben abzustimmen und nach dem passenden Gummi zu suchen. Und manchmal entscheiden wir uns am Ende doch wieder für die gleichen Farben.</p>
            <p>Mit dem BH-Näh-Abo möchten wir dich aus deiner gewohnten Stoffwelt entführen. Vielleicht liegt in deiner nächsten Box eine Spitze, die du dir selbst nie ausgesucht hättest. Vielleicht entdeckst du eine Farbe, die dich vollkommen überrascht.</p>
            <p className="font-display text-2xl text-foreground">Und vielleicht wird genau daraus dein nächstes Lieblingsstück.</p>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8">
        <p className="eyebrow">DEINE ABO-VORTEILE</p>
        <h2 className="mt-2 text-4xl">Mehr als eine Box. Dein Platz in unserer Dessous-Welt. ❤️</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Im BH-Näh-Abo geht es um mehr als wunderschöne Stoffe. Es geht darum, Neues auszuprobieren, gemeinsam
          kreativ zu werden und Teil einer Community zu sein, die ihre Dessous selbst näht.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PERKS.map((p) => (
            <div key={p.n} className="overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-md">
              <img src={p.img} alt="Beispielbild" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
              <p.icon className="h-6 w-6 text-primary" />
              <p className="mt-4 text-xs font-medium tracking-[0.2em] text-primary">{p.n}</p>
              <p className="mt-2 font-display text-2xl leading-snug">{p.h}</p>
              <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* First to sew */}
      <section className="bg-card py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2 lg:px-8">
          <img src={firstImg} loading="lazy" width={1280} height={960} alt="Schnittentwicklung mit Schnittpapier, Lineal, Stoff und Probemodell (Beispielbild)" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <p className="eyebrow">FIRST TO SEW ❤️</p>
            <h2 className="mt-2 text-4xl">Unsere neuen Schnittmuster. Zuerst für dich.</h2>
            <div className="mt-5 space-y-3 text-muted-foreground">
              <p>Stell dir vor, du bekommst ein brandneues Schnittmuster, das es offiziell noch gar nicht zu kaufen gibt. Du darfst es als eine der Ersten ausprobieren, nähen und entdecken.</p>
              <p>Du bekommst neue, für das Abo freigegebene Schnitte kostenlos als digitale Vorabversion und nähst sie in deinem eigenen Tempo. Wenn du möchtest, erzählst du uns, wie dir das Modell gefällt – dein Feedback ist freiwillig, aber für uns unglaublich wertvoll.</p>
              <p>Nach Abschluss der Entwicklung bekommst du selbstverständlich auch die finale Version kostenlos.</p>
            </div>
            <p className="mt-5 font-display text-2xl">Denn die besten Schnittmuster entstehen gemeinsam.</p>
            <p className="mt-4 text-xs text-muted-foreground">
              Exklusiv für aktive Abonnentinnen. Neue Schnittmuster erscheinen nach Entwicklungsstand, nicht zwingend
              alle sechs Wochen und ohne garantierte Anzahl pro Jahr. Bereits veröffentlichte Schnittmuster sind nicht
              automatisch enthalten. Erhaltene Schnittmuster bleiben auch nach einer Kündigung verfügbar.
            </p>
          </div>
        </div>
      </section>

      {/* Price */}
      <section className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-2xl border border-border bg-background p-8 shadow-sm">
          <p className="eyebrow">BH-NÄH-ABO</p>
          <p className="mt-3 font-display text-5xl text-primary">79,90 €</p>
          <p className="text-sm font-medium">alle 6 Wochen</p>
          <p className="mt-6 text-sm font-medium">Deine Mitgliedschaft beinhaltet:</p>
          <ul className="mt-3 space-y-2 text-sm">
            {PRICE_LIST.map((t) => (
              <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{t}</li>
            ))}
          </ul>
          <div className="mt-6 space-y-1 border-t border-border pt-5 text-sm">
            <p className="font-medium">Mindestabnahme: 3 Boxen</p>
            <p className="text-muted-foreground">Gesamtpreis der Mindestabnahme: 239,70 € zuzüglich gegebenenfalls anfallender Versandkosten.</p>
            <p className="text-muted-foreground">Abrechnung: 79,90 € je Box im Abstand von sechs Wochen.</p>
            <p className="text-muted-foreground">Versandkosten: <Todo>noch festlegen</Todo></p>
            <p className="text-muted-foreground">Laufzeit nach den 3 Boxen: <Todo>Verlängerung noch festlegen</Todo></p>
            <p className="text-muted-foreground">Kündigung: <Todo>Frist und Weg noch festlegen</Todo></p>
            <p className="text-muted-foreground">Erste Lieferung: <Todo>noch festlegen</Todo></p>
          </div>
          <div className="mt-6"><JoinButton>Jetzt BH-Näh-Abo Mitglied werden</JoinButton></div>
          <p className="mt-3 text-xs text-muted-foreground">Die genauen Verlängerungs- und Kündigungsbedingungen findest du vor Abschluss deiner Bestellung.</p>
          <p className="mt-2 text-xs text-muted-foreground">Vorschau: Der Abschluss ist im Prototyp noch nicht möglich.</p>
        </div>
        <p className="mt-4 text-center text-sm">
          <Link to="/mein-club" className="text-primary underline-offset-4 hover:underline">Vorschau: Dein Club-Bereich →</Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-16 lg:px-8">
        <h2 className="text-4xl">Häufige Fragen</h2>
        <Accordion type="single" collapsible className="mt-6">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden">
        <img src={boxImg} loading="lazy" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative mx-auto max-w-2xl px-4 py-24 text-center text-background">
          <h2 className="text-4xl lg:text-5xl">Deine nächste Lieblingsspitze wartet schon. ❤️</h2>
          <p className="mt-5">Alle sechs Wochen eine neue Überraschung. Neue Farben. Neue Materialien. Neue Ideen.</p>
          <p className="mt-2">Wir suchen die Stoffe aus. Du machst etwas Wunderschönes daraus.</p>
          <p className="mt-6 text-sm">Und mit FIRST TO SEW nähst du unsere neuesten Schnittmuster, bevor es alle anderen können.</p>
          <p className="mt-2 font-display text-2xl">Nicht einfach ein Stoff-Abo. Deine ganz persönliche Dessous-Überraschung.</p>
          <p className="mt-4 text-sm font-medium">79,90 € alle 6 Wochen. Mindestabnahme 3 Boxen.</p>
          <div className="mt-8"><JoinButton variant="light">Ich möchte dabei sein! <Heart className="ml-2 h-4 w-4" /></JoinButton></div>
        </div>
      </section>
    </div>
  );
}
