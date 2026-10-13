import { createFileRoute } from "@tanstack/react-router";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [
    { title: "Events | Deine Dessous" },
    { name: "description", content: "Gemeinsam nähen: Events und Treffen von Deine Dessous – Details folgen." },
    { property: "og:title", content: "Events | Deine Dessous" },
    { property: "og:description", content: "Gemeinsam nähen: Events und Treffen von Deine Dessous – Details folgen." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Events,
});

function Events() {
  return <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
    <p className="eyebrow">Community</p>
    <h1 className="mt-2 font-display text-5xl">Events</h1>
    <p className="mt-6 text-muted-foreground">Gemeinsam nähen, live dabei sein: Unser Veranstaltungsangebot ist in Vorbereitung.</p>
    <p className="mt-6 text-sm"><Todo>Termine, Orte, Anmeldung und Inhalte werden noch ergänzt.</Todo></p>
  </section>;
}
