import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/erfolgsstories")({
  head: () => ({ meta: [
    { title: "Erfolgsstories | Deine Dessous" },
    { name: "description", content: "Erfolgsstories bei Deine Dessous – Inhalte folgen." },
    { property: "og:title", content: "Erfolgsstories | Deine Dessous" },
    { property: "og:description", content: "Erfolgsstories bei Deine Dessous – Inhalte folgen." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8"><h1 className="text-5xl">Erfolgsstories</h1><p className="mt-6 text-muted-foreground">Inhalte folgen.</p></section>,
});
