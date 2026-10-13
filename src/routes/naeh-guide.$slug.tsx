import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { GUIDES, getGuide } from "@/data/guides";

export const Route = createFileRoute("/naeh-guide/$slug")({
  loader: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Anleitung nicht gefunden" }, { name: "robots", content: "noindex" }] };
    const title = `So nähst du ${loaderData.guide.label} – Schritt für Schritt – Deine Dessous`;
    const description = `${loaderData.guide.intro} ${loaderData.guide.steps.length} Schritte vom Maß nehmen bis zur Anprobe.`;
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
  notFoundComponent: () => (
    <p className="mx-auto max-w-3xl px-4 py-16">
      Diese Anleitung gibt es noch nicht.{" "}
      <Link to="/naeh-guide" className="text-primary underline-offset-4 hover:underline">
        Alle Anleitungen ansehen →
      </Link>
    </p>
  ),
  component: GuidePage,
});

function GuidePage() {
  const { guide } = Route.useLoaderData();
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <Link to="/naeh-guide" className="eyebrow hover:text-primary">
        ← Alle Anleitungen
      </Link>
      <h1 className="mt-2 text-5xl">So nähst du {guide.label}</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">{guide.intro}</p>

      <img src={guide.image} alt={guide.imageAlt} className="mt-8 h-56 w-full rounded-lg object-cover" />

      <ol className="mt-10 space-y-6">
        {guide.steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-sm font-medium">
              {index + 1}
            </span>
            <div>
              <p className="font-display text-2xl">{step.title}</p>
              <p className="mt-1 leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-lg bg-blush p-6">
        <p className="font-display text-2xl">Der Guide wächst noch</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Im Prototyp steht der Überblick mit allen Schritten. Die dazugehörigen Fotos, Videos und Materiallisten pro
          Schritt sind noch nicht angelegt – sie folgen, sobald der Inhalt steht.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <Link
          to="/kategorie/$cat"
          params={{ cat: guide.category }}
          search={{}}
          className="text-primary underline-offset-4 hover:underline"
        >
          Alle {guide.label}-Projekte ansehen →
        </Link>
        <Link to="/mass-nehmen" className="text-primary underline-offset-4 hover:underline">
          So findest du deine Größe →
        </Link>
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <p className="text-sm font-medium">Andere Anleitungen</p>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          {others.map((g) => (
            <li key={g.slug}>
              <Link to="/naeh-guide/$slug" params={{ slug: g.slug }} className="text-primary underline-offset-4 hover:underline">
                So nähst du {g.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
