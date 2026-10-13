import { createFileRoute, Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { SIZE_GROUPS } from "@/data/projects";
import { Todo } from "@/components/shop/LegalPage";
import projectsImage from "@/assets/rose-hero.jpg";
import guideImage from "@/assets/rose-sewing.jpg";
import teil1Image from "@/assets/rose-materials.jpg";
import teil2Image from "@/assets/panty-cream.jpg";
import teil3Image from "@/assets/set-black.jpg";

/** Pill styles: red = leads to projects, grey = leads into the Wissenswelt. */
const PILL_PROJECT =
  "inline-flex items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90";
const PILL_WISSEN =
  "inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary";

/** Common EU orientation values – not brand data. The groups our patterns really cover
 *  are listed on each project page (demo data until Jana supplies the real size charts). */
const BANDS = [
  { underbust: "63–67 cm", size: "65" },
  { underbust: "68–72 cm", size: "70" },
  { underbust: "73–77 cm", size: "75" },
  { underbust: "78–82 cm", size: "80" },
  { underbust: "83–87 cm", size: "85" },
  { underbust: "88–92 cm", size: "90" },
  { underbust: "93–97 cm", size: "95" },
  { underbust: "98–102 cm", size: "100" },
];

const CUPS = [
  { gap: "12–14 cm", cup: "A" },
  { gap: "14–16 cm", cup: "B" },
  { gap: "16–18 cm", cup: "C" },
  { gap: "18–20 cm", cup: "D" },
  { gap: "20–22 cm", cup: "E" },
  { gap: "22–24 cm", cup: "F" },
];

/** Also general EU orientation values for hips – our real panty size chart still has to come from Jana. */
const HIPS = [
  { hip: "84–88 cm", size: "34" },
  { hip: "88–92 cm", size: "36" },
  { hip: "92–96 cm", size: "38" },
  { hip: "96–100 cm", size: "40" },
  { hip: "100–104 cm", size: "42" },
  { hip: "104–108 cm", size: "44" },
  { hip: "108–112 cm", size: "46" },
  { hip: "112–116 cm", size: "48" },
];

/** Rule of thumb, not a brand chart: how far apart hip and waistband sit. */
const BUND = [
  { gap: "weniger als 15 cm", fit: "niedriger Bund, Wäschegummi stärker dehnen" },
  { gap: "15–20 cm", fit: "klassischer Slip, Bund genau nach Maß" },
  { gap: "mehr als 20 cm", fit: "höherer Bund oder eine Größe größer" },
];

/** Body and one-piece swimwear are read from the two tables above, plus one length value. */
const BODY_MAP = [
  { part: "Cups und Unterbrust", table: "Tabelle aus Teil 1" },
  { part: "Hüfte und Bund", table: "Tabelle aus Teil 2" },
  { part: "Rumpflänge", table: "eigener Wert → rechts" },
];

const LENGTHS = [
  { length: "kurz – bis unter die Brust", cut: "Top- oder Bralette-Länge" },
  { length: "mittel – bis zur Taille", cut: "klassischer Body" },
  { length: "lang – bis zur Hüfte", cut: "Body mit hoher Taille oder Badeanzug" },
];

export const Route = createFileRoute("/mass-nehmen")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "So findest du deine Größe – BH, Höschen, Body, Bikini und Badeanzug – Deine Dessous" },
      {
        name: "description",
        content:
          "Mit zwei Maßen zur passenden Größe: Unterbrustweite und Brustumfang für den BH, Hüftumfang und Bundumfang fürs Höschen, Rumpflänge für Body und Badeanzug.",
      },
      { property: "og:title", content: "So findest du deine Größe – BH, Höschen, Body, Bikini und Badeanzug" },
      {
        property: "og:description",
        content:
          "Mit zwei Maßen zur passenden Größe: Unterbrustweite und Brustumfang für den BH, Hüftumfang und Bundumfang fürs Höschen, Rumpflänge für Body und Badeanzug.",
      },
    ],
  }),
  component: SizeGuidePage,
});

function SizeGuidePage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <p className="eyebrow">Wissenswelt</p>
      <h1 className="mt-2 text-5xl">So findest du deine Größe</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Für einen BH, der wirklich sitzt, brauchst du nur zwei Maße: deine Unterbrustweite und deinen Brustumfang.
        Für ein Höschen, das weder einschneidet noch Rüschen wirft, sind es Hüftumfang und Bundumfang. Gemessen wird
        direkt auf der Haut, das Maßband liegt waagerecht – am einfachsten geht es im Stehen vor dem Spiegel.
      </p>

      <p className="mt-6 rounded-lg bg-blush px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        Drei Teile, drei Messungen – und sie gelten doppelt:{" "}
        <span className="font-medium text-foreground">BH</span> ist dasselbe wie das Bikinioberteil,{" "}
        <span className="font-medium text-foreground">Höschen</span> dasselbe wie das Bikiniunterteil,{" "}
        <span className="font-medium text-foreground">Body</span> dasselbe wie der Badeanzug. Wer den einen Schnitt
        richtig ausmisst, hat den anderen schon.
      </p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <a href="#bh" className="rounded-full border border-border px-4 py-1.5 hover:text-primary">
          Zum BH- und Bikinioberteil-Teil ↓
        </a>
        <a href="#hoeschen" className="rounded-full border border-border px-4 py-1.5 hover:text-primary">
          Zum Höschen- und Bikiniunterteil-Teil ↓
        </a>
        <a href="#body" className="rounded-full border border-border px-4 py-1.5 hover:text-primary">
          Zum Body- und Badeanzug-Teil ↓
        </a>
      </div>

      <div id="bh" className="mt-12 border-t border-border pt-10">
        <p className="eyebrow">Teil 1</p>
        <h2 className="mt-2 font-display text-4xl leading-tight">Deine BH-Größe</h2>
        <p className="mt-2 text-sm text-muted-foreground">Gilt genauso für: Bikinioberteil</p>

        <VideoSlot image={teil1Image} alt="Platzhalter für das Video-Tutorial: BH ausmessen" />

        <div className="mt-8 space-y-6">
          <Step n={1} title="Unterbrustweite messen">
            Lege das Maßband eng, aber ohne einzuschnüren, direkt unterhalb der Brust an. Achte darauf, dass es
            überall gleichmäßig anliegt, atme normal aus und lies auf den genauen Zentimeter ab.
          </Step>
          <Step n={2} title="Brustumfang messen">
            Führe das Maßband locker um den Körper an der stärksten Stelle der Brust. Nicht straffer ziehen als
            nötig – der Brustumfang entscheidet zusammen mit der Unterbrustweite über die Cup-Größe.
          </Step>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-5">
            <p className="font-display text-xl">Unterbrustweite → Größe</p>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {BANDS.map((b) => (
                  <tr key={b.size} className="border-t border-border first:border-t-0">
                    <td className="py-1.5 text-muted-foreground">{b.underbust}</td>
                    <td className="py-1.5 text-right font-medium">{b.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border border-border p-5">
            <p className="font-display text-xl">Differenz → Cup</p>
            <p className="mt-1 text-sm text-muted-foreground">Brustumfang minus Unterbrustweite</p>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {CUPS.map((c) => (
                  <tr key={c.cup} className="border-t border-border first:border-t-0">
                    <td className="py-1.5 text-muted-foreground">{c.gap}</td>
                    <td className="py-1.5 text-right font-medium">{c.cup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 rounded-lg bg-blush p-6">
          <p className="font-display text-2xl">Deine Größengruppe im Schnittmuster</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Unsere Schnitte sind in Größengruppen eingeteilt. Ist deine Größe gefunden, wählst du im Projekt
            einfach die passende Gruppe – Materialien und Mengen richten sich danach.
          </p>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {Object.entries(SIZE_GROUPS).map(([group, label]) => (
              <li key={group} className="rounded-md bg-background px-3 py-2">
                <span className="font-medium">Größengruppe {group}</span>
                {label.replace(`Gruppe ${group} · `, " – ")}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Die Gruppen sind im Prototyp mit Beispielwerten hinterlegt.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/kategorie/$cat"
            params={{ cat: "bhs" }}
            search={{}}
            className="inline-flex items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Alle BH Projekte →
          </Link>
          <Link
            to="/kategorie/$cat"
            params={{ cat: "bikini" }}
            search={{}}
            className="inline-flex items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Alle Bikini Projekte →
          </Link>
          <Link to="/naeh-guide/$slug" params={{ slug: "bh" }} className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary">
            So nähst du BH →
          </Link>
          <Link to="/naeh-guide/$slug" params={{ slug: "bikini" }} className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary">
            So nähst du Bikini →
          </Link>
        </div>
      </div>

      <div id="hoeschen" className="mt-12 border-t border-border pt-10">
        <p className="eyebrow">Teil 2</p>
        <h2 className="mt-2 font-display text-4xl leading-tight">Deine Höschengröße</h2>
        <p className="mt-2 text-sm text-muted-foreground">Gilt genauso für: Bikiniunterteil</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Beim Höschen funktioniert es genauso: zwei Maße nehmen, in den Tabellen nachsehen, im Projekt die passende
          Größe ankreuzen. Der Hüftumfang entscheidet über die Größe, der Bundumfang darüber, wie der Bund später
          sitzt.
        </p>

        <VideoSlot image={teil2Image} alt="Platzhalter für das Video-Tutorial: Höschen ausmessen" />

        <div className="mt-8 space-y-6">
          <Step n={1} title="Hüftumfang messen">
            Lege das Maßband waagerecht um die stärkste Stelle des Gesäßes – bei den meisten einige Zentimeter
            unterhalb des Bauchnabels. Das Band darf anliegen, aber nicht einschnüren, und du stehst dabei aufrecht
            mit geschlossenen Füßen.
          </Step>
          <Step n={2} title="Bundumfang messen">
            Miss dort, wo der Höschenbund später sitzen soll: meist etwas unterhalb des Bauchnabels, bei einem
            hohen Schnitt dort, wo er enden soll. Notiere den Wert auf den genauen Zentimeter – er verrät dir,
            wie viel Spiel der Bund braucht.
          </Step>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-5">
            <p className="font-display text-xl">Hüftumfang → Größe</p>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {HIPS.map((h) => (
                  <tr key={h.size} className="border-t border-border first:border-t-0">
                    <td className="py-1.5 text-muted-foreground">{h.hip}</td>
                    <td className="py-1.5 text-right font-medium">{h.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border border-border p-5">
            <p className="font-display text-xl">Differenz → Bund</p>
            <p className="mt-1 text-sm text-muted-foreground">Hüftumfang minus Bundumfang</p>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {BUND.map((b) => (
                  <tr key={b.gap} className="border-t border-border first:border-t-0">
                    <td className="py-1.5 text-muted-foreground">{b.gap}</td>
                    <td className="py-1.5 text-right font-medium">{b.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 rounded-lg bg-blush p-6">
          <p className="font-display text-2xl">Deine Größe im Höschen-Schnittmuster</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Höschen werden nach dem Hüftumfang gewählt. Liegst du zwischen zwei Größen, nimm im Zweifel die größere
            und passe den Bund an – Wäschegummi wird beim Nähen ohnehin leicht gedehnt.
          </p>
          <p className="mt-4 text-sm">
            <Todo>Welche Größen unsere Höschen-Schnitte (Franziska und Hannah) genau abdecken – noch festlegen</Todo>
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/kategorie/$cat"
            params={{ cat: "hoeschen" }}
            search={{}}
            className="inline-flex items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Höschen-Projekte ansehen →
          </Link>
          <Link
            to="/kategorie/$cat"
            params={{ cat: "bikini" }}
            search={{}}
            className="inline-flex items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Alle Bikini Projekte →
          </Link>
          <Link to="/naeh-guide/$slug" params={{ slug: "hoeschen" }} className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary">
            So nähst du Höschen →
          </Link>
          <Link to="/naeh-guide/$slug" params={{ slug: "bikini" }} className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary">
            So nähst du Bikini →
          </Link>
        </div>
      </div>

      <div id="body" className="mt-12 border-t border-border pt-10">
        <p className="eyebrow">Teil 3</p>
        <h2 className="mt-2 font-display text-4xl leading-tight">Deine Body- und Badeanzug-Größe</h2>
        <p className="mt-2 text-sm text-muted-foreground">Gilt genauso für: Badeanzug</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Body und Badeanzug werden nach denselben Maßen gewählt wie die Einzelstücke: oben zählst du nach der
          BH-Tabelle, unten nach der Höschen-Tabelle. Dazu kommt ein Länge-Maß – es entscheidet, ob der Schnitt als
          Top, klassischer Body oder als Einteiler trägt.
        </p>

        <VideoSlot image={teil3Image} alt="Platzhalter für das Video-Tutorial: Body und Badeanzug ausmessen" />

        <div className="mt-8 space-y-6">
          <Step n={1} title="Oberteil messen">
            Unterbrustweite eng und Brustumfang an der stärksten Stelle messen – genau wie in Teil 1. Nach diesen
            beiden Werten richten sich Cups, Bügelgröße und die Breite des Oberteils.
          </Step>
          <Step n={2} title="Hüfte messen">
            Für den unteren Abschluss zählst du den Hüftumfang an der stärksten Stelle des Gesäßes – der Wert aus
            Teil 2. Bei einem hohen Beinausschnitt kommt die Stelle dazu, an der der Ausschnitt enden soll.
          </Step>
          <Step n={3} title="Rumpflänge messen">
            Lege das Maßband an der Schulter an und führe es über die Brust bis zu dem Punkt, an dem Body oder
            Badeanzug enden soll. Notiere den Wert – er sagt dir, ob du den Schnitt kürzer oder länger zuschneidest.
          </Step>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-5">
            <p className="font-display text-xl">Was über die Größe entscheidet</p>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {BODY_MAP.map((m) => (
                  <tr key={m.part} className="border-t border-border first:border-t-0">
                    <td className="py-1.5 text-muted-foreground">{m.part}</td>
                    <td className="py-1.5 text-right font-medium">{m.table}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border border-border p-5">
            <p className="font-display text-xl">Rumpflänge → Schnitt</p>
            <p className="mt-1 text-sm text-muted-foreground">Schulter bis gewünschter Abschluss</p>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {LENGTHS.map((l) => (
                  <tr key={l.length} className="border-t border-border first:border-t-0">
                    <td className="py-1.5 text-muted-foreground">{l.length}</td>
                    <td className="py-1.5 text-right font-medium">{l.cut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 rounded-lg bg-blush p-6">
          <p className="font-display text-2xl">Deine Größe im Body- und Badeanzug-Schnittmuster</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Liegen Oberteil- und Hüftwert in verschiedenen Gruppen, wähle oben die kleinere und unten die größere
            Gruppe und passe den Übergang an – Futter und Gummibänder holen den Unterschied wieder aus.
          </p>
          <p className="mt-4 text-sm">
            <Todo>
              Welche Größen unsere Body- und Badeanzug-Schnitte (Cleo, Wibke, Eugenie, Michaela, Kora) genau abdecken
              – noch festlegen
            </Todo>
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/kategorie/$cat"
            params={{ cat: "body" }}
            search={{}}
            className="inline-flex items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Body-Projekte ansehen →
          </Link>
          <Link
            to="/kategorie/$cat"
            params={{ cat: "badeanzug" }}
            search={{}}
            className="inline-flex items-center rounded-full border border-primary bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Badeanzug-Projekte ansehen →
          </Link>
          <Link to="/naeh-guide/$slug" params={{ slug: "body" }} className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary">
            So nähst du Body →
          </Link>
          <Link to="/naeh-guide/$slug" params={{ slug: "badeanzug" }} className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary">
            So nähst du Badeanzug →
          </Link>
        </div>
      </div>

      <div className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
        <Link to="/projekte" className="group block">
          <span className="block overflow-hidden rounded-md border border-border">
            <img
              src={projectsImage}
              alt="Genähte Dessous-Modelle in verschiedenen Farben"
              className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </span>
          <span className="mt-3 block text-sm font-medium text-primary">Direkt los nähen</span>
          <span className="mt-1 block font-display text-2xl group-hover:text-primary">Alle Projekte entdecken →</span>
        </Link>
        <Link to="/naeh-guide" className="group block">
          <span className="block overflow-hidden rounded-md border border-border">
            <img
              src={guideImage}
              alt="Näharbeit an einem BH"
              className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </span>
          <span className="mt-3 block text-sm font-medium text-muted-foreground">Wissenswelt entdecken</span>
          <span className="mt-1 block font-display text-2xl group-hover:text-primary">So nähst du … →</span>
        </Link>
      </div>
    </section>
  );
}

function VideoSlot({ image, alt }: { image: string; alt: string }) {
  return (
    <figure className="mt-8 overflow-hidden rounded-md border border-border bg-card">
      <div className="relative">
        <img src={image} alt={alt} className="aspect-video w-full object-cover" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-primary/85 text-primary-foreground">
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border px-4 py-3">
        <span className="text-sm font-medium text-primary">Video-Tutorial folgt</span>
        <span className="text-xs text-muted-foreground">Platzhalter – hier wird der Film eingesetzt</span>
      </figcaption>
    </figure>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-sm font-medium">
        {n}
      </span>
      <div>
        <p className="font-display text-2xl">{title}</p>
        <p className="mt-1 leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}
