import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/abbestellen")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { title: "Abbestellen | Deine Dessous" },
      {
        name: "description",
        content: "Nähtipps und neue Schnittmuster per E-Mail abbestellen.",
      },
      { property: "og:title", content: "Abbestellen | Deine Dessous" },
      {
        property: "og:description",
        content: "Nähtipps und neue Schnittmuster per E-Mail abbestellen.",
      },
    ],
  }),
  component: Abbestellen,
});

function Abbestellen() {
  const [email, setEmail] = useState("");

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Newsletter</p>
      <h1 className="mt-2 font-display text-5xl text-foreground">Abbestellen</h1>
      <p className="mt-4 text-muted-foreground">
        Du möchtest keine Nähtipps und Hinweise auf neue Schnittmuster mehr bekommen? Trag deine
        E-Mail-Adresse ein – wir nehmen dich aus dem Verteiler.
      </p>

      <form
        className="mt-8 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          toast("Abbestellen ist noch nicht angebunden", {
            description:
              "Es wird aktuell noch kein Newsletter verschickt. Sobald der Versand läuft, wird deine Adresse hier ausgetragen.",
          });
        }}
      >
        <Input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="deine@email.de"
          aria-label="E-Mail-Adresse"
        />
        <button
          type="submit"
          className="shrink-0 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          Abbestellen
        </button>
      </form>

      <div className="mt-10 space-y-3 text-sm text-muted-foreground">
        <p>
          Du kannst dich jederzeit auch per E-Mail an <Todo>E-Mail-Adresse eintragen</Todo> oder über
          den Abmeldelink am Ende jedes Newsletters abmelden.
        </p>
        <p>
          Die Abmeldung ist wirksam, sobald sie uns erreicht hat. Bereits geplante Nachrichten
          können dich noch erreichen.
        </p>
        <p>
          Mehr dazu in der <Link to="/datenschutz" className="text-primary underline-offset-4 hover:underline">Datenschutzerklärung</Link>.
        </p>
      </div>
    </section>
  );
}
