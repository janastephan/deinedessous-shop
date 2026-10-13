import { createFileRoute, Link } from "@tanstack/react-router";
import { GUIDES } from "@/data/guides";

export const Route = createFileRoute("/naeh-guide/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "So nähst du … – Anleitungen für BH, Höschen, Bikini und Co. – Deine Dessous" },
      {
        name: "description",
        content:
          "Wähle deine Anleitung: So nähst du BH, Höschen, Body, Bikini, Badeanzug oder ein Set – Schritt für Schritt, vom Maß nehmen bis zur Anprobe.",
      },
      { property: "og:title", content: "So nähst du … – Anleitungen für BH, Höschen, Bikini und Co." },
      {
        property: "og:description",
        content:
          "Wähle deine Anleitung: BH, Höschen, Body, Bikini, Badeanzug oder Set – Schritt für Schritt vom Maß nehmen bis zur Anprobe.",
      },
    ],
  }),
  component: GuideIndexPage,
});

function GuideIndexPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
      <p className="eyebrow">Guides</p>
      <h1 className="mt-2 text-5xl">So nähst du …</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        Such dir aus, was du nähen möchtest – jede Anleitung führt dich in eigenen Schritten vom ersten Maß bis zur
        fertigen Anprobe.
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link
              to="/naeh-guide/$slug"
              params={{ slug: guide.slug }}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-soft)] transition hover:border-primary"
            >
              <img src={guide.image} alt={guide.imageAlt} className="h-40 w-full object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-display text-2xl leading-snug">So nähst du {guide.label}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{guide.intro}</p>
                <p className="mt-4 text-sm font-medium text-primary">
                  {guide.steps.length} Schritte · Zum Guide →
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 rounded-lg bg-blush p-6">
        <p className="font-display text-2xl">Die Anleitungen wachsen noch</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Im Prototyp steht jeder Schritt in Textform. Die dazugehörigen Fotos, Videos und Materiallisten pro Schritt
          sind noch nicht angelegt – sie folgen, sobald der Inhalt steht.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <Link to="/mass-nehmen" className="text-primary underline-offset-4 hover:underline">
          So findest du deine Größe →
        </Link>
        <Link to="/projekte" className="text-primary underline-offset-4 hover:underline">
          Jetzt dein Projekt wählen →
        </Link>
      </div>
    </section>
  );
}
