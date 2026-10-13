import { createFileRoute, Link } from "@tanstack/react-router";
import { getSpecial } from "@/data/specials";

export const Route = createFileRoute("/specials/$slug")({
  head: ({ params }) => {
    const special = getSpecial(params.slug);
    const title = special ? `${special.title} – Deine Dessous` : "Special – Deine Dessous";
    const description = special
      ? `${special.title} bei Deine Dessous: im Prototyp als Vorschau angelegt, Inhalte und Termine folgen.`
      : "Specials bei Deine Dessous: im Prototyp als Vorschau angelegt.";
    return {
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: SpecialPage,
});

function SpecialPage() {
  const { slug } = Route.useParams();
  const special = getSpecial(slug);

  if (!special) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
        <p className="eyebrow">Specials</p>
        <h1 className="mt-2 text-5xl">Dieses Special gibt es noch nicht</h1>
        <p className="mt-4 text-muted-foreground">
          Unter diesem Namen ist noch nichts angelegt. Schau in der Specials-Übersicht, was schon geplant ist.
        </p>
        <Link to="/kategorie/$cat" params={{ cat: "specials" }} className="mt-6 inline-block text-primary underline-offset-4 hover:underline">
          Zu Specials →
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Specials</p>
      <h1 className="mt-2 text-6xl">{special.title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        {special.title} ist im Prototyp als Vorschau angelegt – ich habe keine Termine, Inhalte oder Preise
        erfunden. Sobald die Punkte geklärt sind, wird diese Seite damit gefüllt.
      </p>

      <div className="mt-10 rounded-lg bg-blush p-6">
        <p className="font-display text-2xl">Was für {special.title} noch fehlt</p>
        <ul className="mt-4 space-y-3 text-sm">
          {special.open.map((question) => (
            <li key={question} className="flex gap-3">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
              <span className="leading-relaxed">{question}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <Link to="/kategorie/$cat" params={{ cat: "specials" }} className="text-primary underline-offset-4 hover:underline">
          Zu Specials →
        </Link>
        <Link to="/adventskalender" className="text-primary underline-offset-4 hover:underline">
          Adventskalender ansehen →
        </Link>
      </div>
    </section>
  );
}