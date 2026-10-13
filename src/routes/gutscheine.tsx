import { createFileRoute } from "@tanstack/react-router";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/gutscheine")({
  head: () => ({ meta: [
    { title: "Gutscheine | Deine Dessous" },
    { name: "description", content: "Gutscheine von Deine Dessous – Vorschau, Angebot und Einlösebedingungen folgen." },
    { property: "og:title", content: "Gutscheine | Deine Dessous" },
    { property: "og:description", content: "Nähfreude verschenken: Gutschein-Angebot in Vorbereitung." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Gutscheine,
});

function Gutscheine() {
  return <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
    <p className="eyebrow">Materialien</p>
    <h1 className="mt-2 font-display text-5xl">Gutscheine</h1>
    <p className="mt-6 text-muted-foreground">Unser Gutschein-Angebot ist in Vorbereitung. Im Prototyp können noch keine Gutscheine gekauft werden.</p>
    <p className="mt-6 text-sm"><Todo>Gutscheinwerte, Gültigkeit und Einlösebedingungen werden noch ergänzt.</Todo></p>
  </section>;
}