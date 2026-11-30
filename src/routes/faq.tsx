import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQ | Deine Dessous" },
    { name: "description", content: "FAQ bei Deine Dessous – Inhalte folgen." },
    { property: "og:title", content: "FAQ | Deine Dessous" },
    { property: "og:description", content: "FAQ bei Deine Dessous – Inhalte folgen." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8"><h1 className="text-5xl">FAQ</h1><p className="mt-6 text-muted-foreground">Inhalte folgen.</p></section>,
});
