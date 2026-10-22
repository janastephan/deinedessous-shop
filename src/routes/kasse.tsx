import { createFileRoute } from "@tanstack/react-router";
import { ShopifyCartContents } from "@/components/shop/ShopifyCartContents";
export const Route = createFileRoute("/kasse")({
  head: () => ({ meta: [
    { title: "Dein Warenkorb und Kasse | Deine Dessous" },
    { name: "description", content: "Deine Artikelauswahl prüfen und sicher über Shopify bezahlen." },
    { property: "og:title", content: "Kasse – Deine Dessous" },
    { property: "og:description", content: "Deine Artikelauswahl und sicherer Bestellabschluss über Shopify." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: () => <section className="mx-auto max-w-2xl px-4 py-12"><h1 className="mb-8 text-5xl">Deine Auswahl</h1><ShopifyCartContents /></section>,
});
