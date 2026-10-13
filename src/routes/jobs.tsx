import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Jobs – Deine Dessous" },
      {
        name: "description",
        content:
          "Stellenangebote und Initiativbewerbung bei Deine Dessous – rund um Schnitte, Kurse und Nähboxen.",
      },
      { property: "og:title", content: "Jobs – Deine Dessous" },
      {
        property: "og:description",
        content: "Stellenangebote und Initiativbewerbung bei Deine Dessous.",
      },
    ],
  }),
  component: Jobs,
});

function Jobs() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Jobs</p>
      <h1 className="mt-2 font-display text-5xl text-foreground">
        Arbeiten bei Deine Dessous
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Hier stehen bald die offenen Stellen. Bis dahin darfst du dich gern initiativ bewerben.
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-display text-2xl text-foreground">Aktuelle Stellen</h2>
          <p className="mt-2">
            <Todo>Offene Stellen folgen – Titel, Aufgabe, Stundenzahl und Ort</Todo>
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-foreground">Initiativbewerbung</h2>
          <div className="mt-2 space-y-2">
            <p>
              Du nähst, erklärst gern oder hilfst bei Schnitten, Fotos und Boxen mit? Dann schreib
              mir kurz, was du machst und warum es zu Deine Dessous passt.
            </p>
            <p>
              Bewerbungs-E-Mail: <Todo>E-Mail-Adresse für Bewerbungen</Todo>
            </p>
            <p>
              <Todo>Welche Unterlagen du brauchst</Todo>
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl text-foreground">So geht es weiter</h2>
          <div className="mt-2 space-y-2">
            <p>
              <Todo>Wie schnell du zurückmeldest und wie das Gespräch läuft</Todo>
            </p>
          </div>
        </section>
      </div>

      <p className="mt-8">
        <Link className="text-primary underline-offset-4 hover:underline" to="/ueber-uns">
          Mehr über uns
        </Link>
      </p>

      <p className="mt-12 rounded-md border border-dashed border-border p-4 text-xs">
        Entwurf für den Prototyp. Die markierten Felder bitte durch deine echten Angaben ersetzen,
        bevor die Seite live geht.
      </p>
    </article>
  );
}
