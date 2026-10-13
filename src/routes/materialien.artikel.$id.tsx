import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CATEGORIES, COLORS, PRODUCTS, colorLabel } from "@/data/catalog";
import { MATERIAL_GROUPS } from "@/data/material-groups";
import { formatPrice } from "@/lib/configurator";
import { formatMeter, salesLengths, salesUnits } from "@/lib/material-units";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import type { ColorId } from "@/data/types";

export const Route = createFileRoute("/materialien/artikel/$id")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { name: product.name };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.name ?? "Material";
    return {
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title: `${name} kaufen – Deine Dessous` },
        { name: "description", content: `${name} einzeln kaufen – Material für deine Dessous-Projekte. (Demo-Produkt)` },
        { property: "og:title", content: `${name} – Deine Dessous` },
        { property: "og:description", content: `${name} einzeln kaufen – Material für deine Dessous-Projekte.` },
      ],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductPage,
});

function ProductNotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center lg:px-8">
      <h1 className="text-4xl">Dieses Material gibt es nicht.</h1>
      <Link to="/materialien" className="mt-4 inline-block text-primary underline-offset-4 hover:underline">Alle Einzelmaterialien →</Link>
    </section>
  );
}

function ProductPage() {
  const { id } = Route.useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addLines, setOpen } = useCart();
  const [color, setColor] = useState<ColorId | undefined>(product?.colors[0]);
  const lengths = product ? salesLengths(product) : undefined;
  const [qty, setQty] = useState(1);
  const [len, setLen] = useState<number | undefined>(lengths?.[0]);
  if (!product) return <ProductNotFound />;

  const group = MATERIAL_GROUPS.find(
    (g) => (g.categories.includes(product.category) || g.extraProducts?.includes(product.id)) && !g.excludeProducts?.includes(product.id),
  );
  const categoryLabel = CATEGORIES.find((c) => c.id === product.category)?.label;
  const facts: [string, string | undefined][] = [
    ["Zusammensetzung", product.composition],
    ["Elastizität", product.stretch],
    ["Maße", product.dimensions],
    ["Pflege", product.care],
  ];

  const addToCart = () => {
    addLines([{
      key: `${product.id}:${color ?? "-"}`,
      productId: product.id,
      name: product.name,
      color,
      qty: lengths && len ? salesUnits(len, product.unit) : qty,
      unit: product.unit,
      unitPrice: product.price,
    }]);
    toast.success(`${product.name} liegt im Warenkorb.`);
    setOpen(true);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
      <p className="eyebrow">
        <Link to="/materialien" className="hover:text-primary">Materialien</Link>
        {group && <> · <Link to="/materialien/$group" params={{ group: group.slug }} className="hover:text-primary">{group.label}</Link></>}
        {categoryLabel && <> · {categoryLabel}</>}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <ProductThumb product={product} color={color} className="aspect-square w-full rounded-lg border border-border" />
          {product.video && (
            <video src={product.video} controls className="mt-4 w-full rounded-lg border border-border" aria-label={`Video zu ${product.name}`} />
          )}
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-4">
            <p className="text-xl">{formatPrice(product.price)} <span className="text-sm text-muted-foreground">/ {product.unit}</span></p>
            <StockBadge stock={product.stock} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Demo-Produkt: Preis und Bestand sind Beispiele.</p>
          {product.description && <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>}

          {product.colors.length > 0 && (
            <div className="mt-8">
              <p className="text-sm font-medium">Farbe{product.colors.length > 1 ? "n" : ""}{color ? `: ${colorLabel(color)}` : ""}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-label={colorLabel(c)}
                    aria-pressed={color === c}
                    className={`rounded-full p-0.5 ring-offset-2 ring-offset-background ${color === c ? "ring-2 ring-primary" : ""}`}
                  >
                    <Swatch color={c} className="size-7" />
                  </button>
                ))}
              </div>
              {product.colorCodes && Object.values(product.colorCodes).some(Boolean) && (
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  {product.colors.map((c) => product.colorCodes?.[c] && (
                    <li key={c}>{colorLabel(c)}: Farbcode {product.colorCodes[c]}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {lengths ? (
              <div>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Länge wählen">
                  {lengths.map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={len === l}
                      onClick={() => setLen(l)}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${len === l ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/60"}`}
                    >
                      {formatMeter(l)}
                    </button>
                  ))}
                </div>
                {len && (
                  <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
                    {formatMeter(len)} · {formatPrice(product.price * salesUnits(len, product.unit))}
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-center rounded-full border border-border">
                <Button variant="ghost" size="icon" aria-label="Menge verringern" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus /></Button>
                <span className="w-8 text-center" aria-live="polite">{qty}</span>
                <Button variant="ghost" size="icon" aria-label="Menge erhöhen" onClick={() => setQty((q) => q + 1)}><Plus /></Button>
              </div>
            )}
            <Button size="lg" className="rounded-full" disabled={product.stock === "out"} onClick={addToCart}>
              <ShoppingBag /> In den Warenkorb
            </Button>
          </div>

          {facts.some(([, v]) => v) ? (
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {facts.filter(([, v]) => v).map(([label, value]) => (
                <div key={label} className="grid grid-cols-3 gap-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="col-span-2">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-10 border-t border-border pt-4 text-sm text-muted-foreground">Weitere Produktdetails folgen.</p>
          )}
        </div>
      </div>
    </section>
  );
}
