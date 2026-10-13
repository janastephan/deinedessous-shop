import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CATEGORIES, PRODUCTS, colorLabel, getProduct } from "@/data/catalog";
import { averageRating, reviewsForProduct } from "@/data/reviews";
import { MATERIAL_GROUPS } from "@/data/material-groups";
import { PROJECTS } from "@/data/projects";
import { THREAD_ID, formatPrice } from "@/lib/configurator";
import { formatMeter, salesLengths, salesUnits } from "@/lib/material-units";
import { assembleLabel, missingLines, projectUsingPattern, projectUsingProduct, relatedProducts } from "@/lib/product-extras";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";
import { MaterialCard } from "@/components/shop/MaterialCard";
import { Todo } from "@/components/shop/LegalPage";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { Minus, Plus, ShoppingBag, Star } from "lucide-react";
import type { CartLine, ColorId } from "@/data/types";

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

function formatReviewDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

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
  const [withThread, setWithThread] = useState(false);
  const [withPatternProject, setWithPatternProject] = useState(false);
  const [withClub, setWithClub] = useState(false);
  const [have, setHave] = useState<Record<string, boolean>>({});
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

  const thread = getProduct(THREAD_ID);
  const reviews = reviewsForProduct(product);
  const patternProject = product.category === "schnittmuster" ? projectUsingPattern(PROJECTS, product.id) : undefined;
  const bhProject = projectUsingProduct(PROJECTS, product.id);
  const missing = bhProject ? missingLines(bhProject, product.id) : undefined;
  const related = relatedProducts(PRODUCTS, product, group?.categories ?? [product.category]);

  const addToCart = () => {
    const lines: CartLine[] = [{
      key: `${product.id}:${color ?? "-"}`,
      productId: product.id,
      name: product.name,
      color,
      qty: lengths && len ? salesUnits(len, product.unit) : qty,
      unit: product.unit,
      unitPrice: product.price,
    }];
    if (withThread && thread && thread.id !== product.id) {
      const tc = color && thread.colors.includes(color) ? color : thread.colors[0];
      lines.push({ key: `${thread.id}:${tc ?? "-"}`, productId: thread.id, name: thread.name, color: tc, qty: 1, unit: thread.unit, unitPrice: thread.price });
    }
    addLines(lines);
    toast.success(`${product.name} liegt im Warenkorb.`);
    if (withClub) toast.info("Club-Test vorgemerkt – die Testbedingungen folgen.");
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

          {patternProject ? (
            <div className="mt-6 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
              <label className="flex items-start gap-3">
                <Checkbox checked={withPatternProject} onCheckedChange={(v) => setWithPatternProject(v === true)} className="mt-0.5" />
                <span>
                  z. B.: <span className="font-medium">{patternProject.title}</span>
                  <Link to="/projekte" className="block text-primary underline-offset-4 hover:underline">In der Projektwelt entdecken</Link>
                  {withPatternProject && (
                    <span className="block text-muted-foreground">Vorgemerkt – das Projekt findest du in der Projektwelt.</span>
                  )}
                </span>
              </label>
              <Link to="/projekte/$slug" params={{ slug: patternProject.slug }} className="mt-3 inline-block text-primary underline-offset-4 hover:underline">
                {assembleLabel(patternProject.type)}
              </Link>
            </div>
          ) : thread && product.id !== thread.id && (
            <label className="mt-6 flex items-start gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
              <Checkbox checked={withThread} onCheckedChange={(v) => setWithThread(v === true)} className="mt-0.5" />
              <span>
                <span className="font-medium">Nicht vergessen:</span> passendes Nähgarn dazu packen
                <span className="block text-muted-foreground">{thread.name} · {formatPrice(thread.price)}{color ? ` · ${colorLabel(color)}` : ""}</span>
              </span>
            </label>
          )}
          <label className="mt-3 flex items-start gap-3 rounded-lg border border-border p-4 text-sm">
            <Checkbox checked={withClub} onCheckedChange={(v) => setWithClub(v === true)} className="mt-0.5" />
            <span>
              <span className="font-medium">BRA SEWING CLUB</span> einen Monat testen für <Todo>Preis folgt</Todo>
              <Link to="/abo" className="block text-primary underline-offset-4 hover:underline">Mehr zum Club</Link>
            </span>
          </label>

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

      {missing && bhProject && (
        <div className="mt-16 rounded-lg border border-border p-6">
          <h2 className="text-2xl">Für einen BH fehlen dir noch diese {missing.missing.length}/{missing.total} Materialien</h2>
          <p className="mt-1 text-sm text-muted-foreground">Am Beispiel {bhProject.title} – hak ab, was du schon hast.</p>
          <ul className="mt-4 space-y-2">
            {missing.missing.map((l) => {
              const p = getProduct(l.defaultProductId);
              return (
                <li key={l.slot}>
                  <label className="flex items-center gap-3 text-sm">
                    <Checkbox checked={!!have[l.slot]} onCheckedChange={(v) => setHave((h) => ({ ...h, [l.slot]: v === true }))} />
                    <span className={have[l.slot] ? "text-muted-foreground line-through" : ""}>{l.label}{p ? ` – ${p.name}` : ""}</span>
                  </label>
                </li>
              );
            })}
          </ul>
          <Button asChild variant="secondary" className="mt-4 rounded-full">
            <Link to="/projekte/$slug" params={{ slug: bhProject.slug }}>Komplettes Projekt zusammenstellen</Link>
          </Button>
        </div>
      )}

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-3xl">Zu deinem Produkt könnte passen</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => <MaterialCard key={p.id} product={p} />)}
          </div>
        </div>
      )}

      <div className="mt-16 border-t border-border pt-10">
        <h2 className="text-3xl">Kundinnen, die dieses Produkt gekauft haben, sagen</h2>
        <p className="mt-4 text-sm text-muted-foreground">Testbewertungen als Beispiele – echte Kundinnenstimmen folgen.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.author + r.date} className="rounded-lg border border-border p-4">
              <div className="flex items-center gap-1" aria-label={`Bewertung: ${r.rating} von 5 Sternen`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className={`size-4 ${n <= r.rating ? "fill-primary text-primary" : "text-muted-foreground/40"}`} aria-hidden />
                ))}
                <span className="ml-2 text-sm font-medium">{r.title}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              <p className="mt-3 text-xs text-muted-foreground">{r.author} · {formatReviewDate(r.date)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">Durchschnitt: <span className="font-medium">{averageRating(reviews).toLocaleString("de-DE", { minimumFractionDigits: 1 })} von 5</span> ({reviews.length} Bewertungen)</p>
      </div>
    </section>
  );
}
