import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/buegel")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Passbügelsets und Bügelserien – Deine Dessous" },
      {
        name: "description",
        content:
          "Übersicht unserer Passbügelsets und Bügelserien – welche Bügelserie zu welchem Schnittmuster passt.",
      },
      { property: "og:title", content: "Passbügelsets und Bügelserien – Deine Dessous" },
      {
        property: "og:description",
        content: "Welche Bügelserie und welches Passbügelset zu deinem Schnittmuster passt.",
      },
    ],
  }),
  component: Buegel,
});

function Buegel() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Bügel</p>
      <h1 className="mt-2 font-display text-5xl text-foreground">
        Passbügelsets und Bügelserien
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Hier findest du bald unsere Passbügelsets und Bügelserien – und welche Bügelgröße zu
        deinem Schnittmuster passt.
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-display text-2xl text-foreground">Bügelserien</h2>
          <p className="mt-2">
            <Todo>Bügelserien folgen – Name, Größen und passende Schnittmuster</Todo>
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-foreground">Passbügelsets</h2>
          <p className="mt-2">
            <Todo>Passbügelsets folgen – Inhalt, Preis und Verfügbarkeit</Todo>
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-foreground">So liest du die Bügelgröße</h2>
          <p className="mt-2">
            Eine Bügelgröße wie 17.1 besteht aus zwei Teilen: Die ersten beiden Zahlen stehen für
            die Bügelserie, die Zahl nach dem Punkt für die richtige Größe.
          </p>
        </section>
      </div>

      <p className="mt-8">
        <Link className="text-primary underline-offset-4 hover:underline" to="/naehbuddy">
          Noch Fragen? Unser Nähbuddy hilft dir weiter
        </Link>
      </p>

      <p className="mt-12 rounded-md border border-dashed border-border p-4 text-xs">
        Entwurf für den Prototyp. Die markierten Felder bitte durch deine echten Angaben ersetzen,
        bevor die Seite live geht.
      </p>
    </article>
  );
}
