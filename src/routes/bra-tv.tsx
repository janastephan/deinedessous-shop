import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/bra-tv")({
  head: () => ({ meta: [
    { title: "BRA TV | Deine Dessous" },
    { name: "description", content: "BRA TV bei Deine Dessous – Inhalte folgen." },
    { property: "og:title", content: "BRA TV | Deine Dessous" },
    { property: "og:description", content: "BRA TV bei Deine Dessous – Inhalte folgen." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8"><h1 className="text-5xl">BRA TV</h1><p className="mt-6 text-muted-foreground">Inhalte folgen.</p></section>,
});
