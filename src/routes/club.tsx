import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/club")({
  head: () => ({ meta: [
    { title: "BRA SEWING CLUB | Deine Dessous" },
    { name: "description", content: "BRA SEWING CLUB bei Deine Dessous – Inhalte folgen." },
    { property: "og:title", content: "BRA SEWING CLUB | Deine Dessous" },
    { property: "og:description", content: "BRA SEWING CLUB bei Deine Dessous – Inhalte folgen." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8"><h1 className="text-5xl">BRA SEWING CLUB</h1><p className="mt-6 text-muted-foreground">Inhalte folgen.</p></section>,
});
