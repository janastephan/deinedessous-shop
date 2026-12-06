import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CATEGORIES, PRODUCTS, colorLabel, getProduct } from "@/data/catalog";
import { averageRating, reviewsForProduct } from "@/data/reviews";
import { MATERIAL_GROUPS } from "@/data/material-groups";
import { PROJECTS } from "@/data/projects";
import { THREAD_ID, formatPrice } from "@/lib/configurator";
import { formatMeter, orderTotalCents, salesLengths } from "@/lib/material-units";
import { assembleLabel, grandTotalCents, missingLines, projectUsingPattern, projectUsingProduct, relatedProducts } from "@/lib/product-extras";
import { packageContents } from "@/lib/stoffpakete";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";
import { MaterialCard } from "@/components/shop/MaterialCard";
import { BuyPrice } from "@/components/shop/BuyPrice";
import { OrderSummary, type OrderLine } from "@/components/shop/OrderSummary";
import { Todo } from "@/components/shop/LegalPage";
import { ReviewForm } from "@/components/shop/ReviewForm";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Minus, Play, Plus, ShoppingBag, Star } from "lucide-react";
import type { ColorId } from "@/data/types";

function formatReviewDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

/** Produktseite eines Beispielartikels aus dem Demo-Katalog. */
export function DemoProductPage({ id }: { id: string }) {
  const product = PRODUCTS.find((p) => p.id === id);
  const [color, setColor] = useState<ColorId | undefined>(product?.colors[0]);
  const lengths = product ? salesLengths(product) : undefined;
  const [qty, setQty] = useState(1);
  const [len, setLen] = useState<number | undefined>(lengths?.[0]);
  const [withThread, setWithThread] = useState(false);
  const [withNeedles, setWithNeedles] = useState(false);
  const [have, setHave] = useState<Record<string, boolean>>({});
  if (!product) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center lg:px-8">
        <h1 className="text-4xl">Dieses Material gibt es nicht.</h1>
        <Link to="/materialien" className="mt-4 inline-block text-primary underline-offset-4 hover:underline">Alle Einzelmaterialien →</Link>
      </section>
    );
  }

  const group = MATERIAL_GROUPS.find(
    (g) => (g.categories.includes(product.category) || g.extraProducts?.includes(product.id)) && !g.excludeProducts?.includes(product.id),
  );
  const categoryLabel = CATEGORIES.find((c) => c.id === product.category)?.label;
  const facts: [string, string | undefined][] = [
    ["Zusammensetzung", product.composition],
    ["Elastizität", product.stretch],
    ["Maße", product.dimensions],
    ["Pflege", product.care],
    [product.packageArticles ? "Farben im Paket" : "Farben", product.colors.length ? product.colors.map((c) => colorLabel(c)).join(", ") : undefined],
  ];
  const photos = [product.image, ...(product.gallery ?? [])].filter((x): x is string => !!x);

  const thread = getProduct(THREAD_ID);
  const needles = getProduct("acc-needles");
  const reviews = reviewsForProduct(product);
  const patternProject = product.category === "schnittmuster" ? projectUsingPattern(PROJECTS, product.id) : undefined;
  const bhProject = projectUsingProduct(PROJECTS, product.id);
  const checklists = ([["einen BH", bhProject], ["ein Höschen", projectUsingProduct(PROJECTS, product.id, "hoeschen")]] as const)
    .flatMap(([label, project]) => (project ? [{ label, project, ...missingLines(project, product.id) }] : []));
  const related = relatedProducts(PRODUCTS, product, group?.categories ?? [product.category]);

  const contents = product.packageArticles ? packageContents(product.packageArticles, PRODUCTS) : [];
  const packageCents = contents.reduce((sum, item) => sum + item.cents, 0);
  const totalCents = product.packageArticles ? packageCents * qty : orderTotalCents(product, { length: len, quantity: qty });
  const priceNote = product.packageArticles
    ? `${contents.length} Materialien im Set`
    : lengths
      ? len ? `${formatMeter(len)} · ${formatPrice(product.price)} / ${product.unit}` : `Preis je ${product.unit}`
      : qty > 1 ? `${qty} × ${formatPrice(product.price)} / ${product.unit}` : `${formatPrice(product.price)} / ${product.unit}`;

  const threadOffer = !!thread && product.id !== thread.id && !patternProject;
  const needlesOffer = !!needles && product.id !== needles.id;
  const chosenExtras = [
    threadOffer && withThread ? thread : undefined,
    needlesOffer && withNeedles ? needles : undefined,
  ].filter((p): p is NonNullable<typeof thread> => !!p);
  const orderLines: OrderLine[] = [
    { label: product.name, amount: formatPrice(totalCents), note: priceNote },
    ...chosenExtras.map((p) => ({ label: p.name, amount: formatPrice(p.price), note: `${formatPrice(p.price)} / ${p.unit}` })),
  ];
  const grandTotal = grandTotalCents(totalCents, chosenExtras.map((p) => p.price));

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
      <p className="eyebrow">
        <Link to="/materialien" className="hover:text-primary">Materialien</Link>
        {group && <> · <Link to="/materialien/$group" params={{ group: group.slug }} className="hover:text-primary">{group.label}</Link></>}
        {categoryLabel && <> · {categoryLabel}</>}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          {photos[0] ? (
            <img src={photos[0]} alt={product.name} className="aspect-square w-full rounded-lg border border-border object-cover" />
          ) : (
            <ProductThumb product={product} color={color} className="aspect-square w-full rounded-lg border border-border" />
          )}
          <div className="mt-3 grid grid-cols-2 gap-3">
            {photos.length > 1 ? (
              photos.slice(1).map((src, i) => (
                <img key={src} src={src} alt={`${product.name} Bild ${i + 2}`} loading="lazy" className="aspect-square w-full rounded-lg border border-border object-cover" />
              ))
            ) : (
              <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-border">
                <ProductThumb product={product} color={color} className="size-full opacity-70" />
                <span className="absolute inset-x-0 bottom-3 mx-auto w-fit rounded bg-background/90 px-2 py-1 text-xs">Weitere Bilder folgen – Platzhalter</span>
              </div>
            )}
            {product.video ? (
              <video src={product.video} controls className="aspect-square w-full rounded-lg border border-border object-cover" aria-label={`Video zu ${product.name}`} />
            ) : (
              <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-border">
                <ProductThumb product={product} color={color} className="size-full opacity-70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-foreground/30">
                  <span className="flex size-14 items-center justify-center rounded-full bg-background/90">
                    <Play className="size-6 fill-primary text-primary" />
                  </span>
                  <span className="rounded bg-background/90 px-2 py-1 text-xs">Produktvideo folgt – Platzhalter</span>
                </div>
              </div>
            )}
          </div>
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-4">
            <p className="text-xl">{formatPrice(product.price)} <span className="text-sm text-muted-foreground">/ {product.unit}</span></p>
            <StockBadge stock={product.stock} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Beispielartikel: Preis und Bestand sind Beispiele, bestellbar ist der Artikel erst mit Shopify-Anbindung.</p>
          <div className="mt-6">
            <p className="text-sm font-medium">Beschreibung</p>
            {product.description
              ? <p className="mt-1 leading-relaxed text-muted-foreground">{product.description}</p>
              : <p className="mt-1 text-sm"><Todo>Produktbeschreibung folgt</Todo></p>}
          </div>

          {product.packageArticles ? (
            <div className="mt-8">
              <p className="text-sm font-medium">Farben im Paket</p>
              {product.colors.length > 0 ? (
                <>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {product.colors.map((c) => (
                      <li key={c} className="flex items-center gap-2 text-sm">
                        <Swatch color={c} className="size-6" /> {colorLabel(c)}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-muted-foreground">Jedes Material hat die Farbe, die bei ihm im Paket steht.</p>
                </>
              ) : (
                <p className="mt-1 text-sm"><Todo>Paketfarben folgen</Todo></p>
              )}
            </div>
          ) : product.colors.length > 0 && (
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

          <div className="mt-8">
            {lengths ? (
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
            ) : (
              <div className="flex w-fit items-center rounded-full border border-border">
                <Button variant="ghost" size="icon" aria-label="Menge verringern" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus /></Button>
                <span className="w-8 text-center" aria-live="polite">{qty}</span>
                <Button variant="ghost" size="icon" aria-label="Menge erhöhen" onClick={() => setQty((q) => q + 1)}><Plus /></Button>
              </div>
            )}
            <BuyPrice amount={formatPrice(totalCents)} note={priceNote}>
              <Button size="lg" className="rounded-full" disabled title="Noch nicht mit Shopify verknüpft">
                <ShoppingBag /> Jetzt kaufen
              </Button>
            </BuyPrice>
          </div>

          {patternProject ? (
            <div className="mt-6 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
              <label className="flex items-start gap-3">
                <Checkbox checked={withThread} onCheckedChange={(v) => setWithThread(v === true)} className="mt-0.5" />
                <span>
                  z. B.: <span className="font-medium">{patternProject.title}</span>
                  <Link to="/projekte" className="block text-primary underline-offset-4 hover:underline">In der Projektwelt entdecken</Link>
                  {withThread && (
                    <span className="block text-muted-foreground">Vorgemerkt – das Projekt findest du in der Projektwelt.</span>
                  )}
                </span>
              </label>
              <Link to="/projekte/$slug" params={{ slug: patternProject.slug }} className="mt-3 inline-block text-primary underline-offset-4 hover:underline">
                {assembleLabel(patternProject.type)}
              </Link>
            </div>
          ) : threadOffer && thread && (
            <label className="mt-6 flex items-start gap-3 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
              <Checkbox checked={withThread} onCheckedChange={(v) => setWithThread(v === true)} className="mt-0.5" />
              <span>
                <span className="font-medium">Nicht vergessen:</span> passendes Nähgarn dazu packen
                <span className="block text-muted-foreground">{thread.name} · {formatPrice(thread.price)}{color ? ` · ${colorLabel(color)}` : ""}</span>
                {withThread && <span className="block text-muted-foreground">Notiert – in den Warenkorb kann das Garn, sobald die Shopify-Artikel verknüpft sind.</span>}
              </span>
            </label>
          )}
          {needlesOffer && needles && (
            <label className="mt-3 flex items-start gap-3 rounded-lg border border-border p-4 text-sm">
              <Checkbox checked={withNeedles} onCheckedChange={(v) => setWithNeedles(v === true)} className="mt-0.5" />
              <span>
                <span className="font-medium">Für schöne Stiche:</span> passende Nähnadeln (Super Stretch)
                <span className="block text-muted-foreground">{needles.name} · {formatPrice(needles.price)} / {needles.unit}</span>
                <Link to="/materialien/artikel/$id" params={{ id: needles.id }} className="block text-primary underline-offset-4 hover:underline">Mehr erfahren</Link>
                {withNeedles && <span className="block text-muted-foreground">Notiert – in den Warenkorb können die Nadeln, sobald die Shopify-Artikel verknüpft sind.</span>}
              </span>
            </label>
          )}

          <dl className="mt-10 divide-y divide-border border-y border-border">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-3 gap-4 py-3 text-sm">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="col-span-2">{value ?? <Todo>{label} folgt</Todo>}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {contents.length > 0 && (
        <div className="mt-16">
          <h2 className="text-3xl">Das ist in deinem Stoffpaket</h2>
          <p className="mt-2 text-sm text-muted-foreground">Feste Mischung aus den einzelnen Materialien – jeder Artikel ist auch einzeln erhältlich.</p>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {contents.map(({ product: item, amount, cents, color: itemColor }, i) => (
              <li key={`${item.id}-${i}`} className="flex items-baseline justify-between gap-4 py-3">
                <span>
                  <Link to="/materialien/artikel/$id" params={{ id: item.id }} className="hover:text-primary">{item.name}</Link>
                  <span className="block text-xs text-muted-foreground">{amount}{itemColor ? ` · ${colorLabel(itemColor)}` : ""} · {formatPrice(item.price)} / {item.unit}</span>
                </span>
                <span className="shrink-0">{formatPrice(cents)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-lg">Gesamt: <span className="font-medium">{formatPrice(packageCents)}</span></p>
        </div>
      )}

      {checklists.length > 0 && (
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {checklists.map(({ label, project, missing, total }) => (
            <div key={project.slug} className="rounded-lg border border-border p-6">
              <h2 className="text-2xl">Für {label} fehlen dir noch diese {missing.length}/{total} Materialien</h2>
              <p className="mt-1 text-sm text-muted-foreground">Am Beispiel {project.title} – hak ab, was du schon hast.</p>
              <ul className="mt-4 space-y-2">
                {missing.map((l) => {
                  const p = getProduct(l.defaultProductId);
                  const key = `${project.slug}:${l.slot}`;
                  return (
                    <li key={l.slot}>
                      <label className="flex items-center gap-3 text-sm">
                        <Checkbox checked={!!have[key]} onCheckedChange={(v) => setHave((h) => ({ ...h, [key]: v === true }))} />
                        <span className={have[key] ? "text-muted-foreground line-through" : ""}>{l.label}{p ? ` – ${p.name}` : ""}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              <Button asChild variant="secondary" className="mt-4 rounded-full">
                <Link to="/projekte/$slug" params={{ slug: project.slug }}>Komplettes Projekt zusammenstellen</Link>
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-16">
        <OrderSummary
          lines={orderLines}
          total={formatPrice(grandTotal)}
          note="Beispielartikel: Preise sind Beispiele, bestellbar ist der Artikel erst mit Shopify-Anbindung."
        >
          <Button size="lg" className="rounded-full" disabled title="Noch nicht mit Shopify verknüpft">
            <ShoppingBag /> Jetzt kaufen
          </Button>
        </OrderSummary>
      </div>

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
        <ReviewForm key={product.id} productName={product.name} />
      </div>
    </section>
  );
}
