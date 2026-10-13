import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CATEGORIES, PRODUCTS, colorLabel } from "@/data/catalog";
import { formatPrice } from "@/lib/configurator";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";

export const Route = createFileRoute("/materialien/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Alle Einzelmaterialien – Spitze, Lycra, Gummis | Deine Dessous" },
      { name: "description", content: "Spitze, Lycra, Powernet, Gummis, Verschlüsse und Bügel einzeln kaufen." },
      { property: "og:title", content: "Alle Einzelmaterialien – Deine Dessous" },
      { property: "og:description", content: "Alle Materialien für deine Dessous einzeln entdecken." },
    ],
  }),
  component: Materials,
});

function Materials() {
  const [cat, setCat] = useState("alle");
  const items = PRODUCTS.filter((p) => p.category !== "kurs" && (cat === "alle" || p.category === cat));
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="eyebrow">Shop</p>
      <h1 className="mt-2 text-6xl">Alle Einzelmaterialien</h1>
      <div className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 lg:flex-wrap">
        {[{ id: "alle", label: "Alle Produkte" }, ...CATEGORIES].map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm", cat === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card")}>{c.label}</button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-lg border border-border bg-card">
            <ProductThumb product={p} color={p.colors[0]} className="aspect-square w-full" />
            <div className="p-4">
              <h3 className="font-sans text-sm font-normal">{p.name}</h3>
              <div className="mt-2 flex flex-wrap gap-1">{p.colors.map((c) => <Swatch key={c} color={c} className="size-4" />)}</div>
              <p className="sr-only">{p.colors.map(colorLabel).join(", ")}</p>
              <div className="mt-2 flex justify-between"><span>{formatPrice(p.price)} <span className="text-xs text-muted-foreground">/ {p.unit}</span></span><StockBadge stock={p.stock} /></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
