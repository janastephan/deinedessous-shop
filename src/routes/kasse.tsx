import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/lib/cart";
import { getProduct, colorLabel } from "@/data/catalog";
import { formatPrice } from "@/lib/configurator";
import { formatMeter, metersFor, salesLengths, salesUnits, stepLength } from "@/lib/material-units";
import { ProductThumb } from "@/components/shop/ProductThumb";
import { Todo } from "@/components/shop/LegalPage";

export const Route = createFileRoute("/kasse")({
  head: () => ({
    meta: [
      { title: "Kasse (Entwurf) | Deine Dessous" },
      { name: "description", content: "Entwurf der Kasse: Adresse, Versand, Zahlung und Bestellübersicht. Im Prototyp wird nichts bestellt." },
      { property: "og:title", content: "Kasse (Entwurf) – Deine Dessous" },
      { property: "og:description", content: "Entwurf der Kasse mit Bestellübersicht. Im Prototyp wird nichts bestellt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const PAYMENTS = ["Kreditkarte", "PayPal", "Klarna", "SEPA-Lastschrift"];

function Field({ id, label, className, ...rest }: { id: string; label: string; className?: string } & React.ComponentProps<"input">) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="eyebrow">{label}</Label>
      <Input id={id} className="mt-2 h-11 bg-card" {...rest} />
    </div>
  );
}

function CheckoutPage() {
  const { lines, total, setQty, removeLine } = useCart();
  const [payment, setPayment] = useState(PAYMENTS[0]!);
  const [agb, setAgb] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agb) {
      toast("Bitte bestätige AGB und Widerrufsbelehrung.");
      return;
    }
    toast("Entwurf – es wurde nichts bestellt", { description: "Die Kasse wird später über Shopify angebunden." });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
      <p className="eyebrow">Entwurf</p>
      <h1 className="mt-2 text-5xl sm:text-6xl">Kasse</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Platzhalter-Seite für den späteren Bestellabschluss. Es werden keine Daten gespeichert, nichts verschickt und nichts bezahlt.
      </p>

      {lines.length === 0 ? (
        <div className="mt-12 rounded-lg border border-border bg-card p-10 text-center">
          <p className="text-muted-foreground">Dein Warenkorb ist noch leer.</p>
          <Button asChild className="mt-6 rounded-full"><Link to="/projekte">Alle Projekte entdecken</Link></Button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-10">
            <section>
              <h2 className="font-display text-3xl">1. Kontakt</h2>
              <div className="mt-4 grid gap-4">
                <Field id="email" label="E-Mail-Adresse" type="email" autoComplete="email" required />
              </div>
            </section>

            <section>
              <h2 className="font-display text-3xl">2. Lieferadresse</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field id="vorname" label="Vorname" autoComplete="given-name" required />
                <Field id="nachname" label="Nachname" autoComplete="family-name" required />
                <Field id="strasse" label="Straße und Hausnummer" autoComplete="street-address" className="sm:col-span-2" required />
                <Field id="plz" label="Postleitzahl" autoComplete="postal-code" required />
                <Field id="ort" label="Ort" autoComplete="address-level2" required />
                <Field id="land" label="Land" defaultValue="Deutschland" autoComplete="country-name" className="sm:col-span-2" required />
              </div>
            </section>

            <section>
              <h2 className="font-display text-3xl">3. Versand</h2>
              <div className="mt-4 rounded-lg border border-border bg-card p-5 text-sm">
                <p>Versandart und Kosten: <Todo>folgt – Versandarten, Preise und Lieferzeiten von Jana</Todo></p>
                <p className="mt-2 text-muted-foreground">Digitale Artikel (Schnittmuster-PDF, Onlinekurse) werden nicht versendet.</p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-3xl">4. Zahlung</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Zahlungsart">
                {PAYMENTS.map((p) => (
                  <label key={p} className={`flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-4 text-sm ${payment === p ? "border-primary" : "border-border"}`}>
                    <input type="radio" name="payment" className="accent-[var(--primary)]" checked={payment === p} onChange={() => setPayment(p)} />
                    {p}
                  </label>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Welche Zahlungsarten angeboten werden, <Todo>legt Jana fest</Todo>. Hier sind es nur Beispiele.</p>
            </section>

            <label className="flex items-start gap-3 text-sm">
              <Checkbox className="size-6 shrink-0 rounded-md" checked={agb} onCheckedChange={(c) => setAgb(c === true)} />
              <span className="pt-0.5">
                Ich habe die <Link to="/agb" className="text-primary underline-offset-4 hover:underline">AGB</Link> und die{" "}
                <Link to="/widerruf" className="text-primary underline-offset-4 hover:underline">Widerrufsbelehrung</Link> gelesen.
              </span>
            </label>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-display text-3xl">Deine Bestellung</h2>
              <ul className="mt-4 divide-y divide-border">
                {lines.map((l) => {
                  const p = getProduct(l.productId);
                  const lengths = salesLengths(p);
                  const meters = lengths ? metersFor(l.qty, l.unit) : undefined;
                  const prevLen = meters !== undefined ? stepLength(meters, lengths!, -1) : undefined;
                  const nextLen = meters !== undefined ? stepLength(meters, lengths!, 1) : undefined;
                  return (
                    <li key={l.key} className="flex gap-3 py-3">
                      <ProductThumb product={p} color={l.color} className="size-14 shrink-0 rounded-md" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm leading-snug">{l.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {[l.color && colorLabel(l.color), meters !== undefined ? formatMeter(meters) : `${l.qty} × ${l.unit}`, l.note].filter(Boolean).join(" · ")}
                        </p>
                        <div className="mt-1 flex items-center gap-3 text-xs">
                          {!p.digital && (meters !== undefined ? (
                            <span className="inline-flex items-center gap-2">
                              <button type="button" aria-label="Weniger" className="px-1 disabled:opacity-40" disabled={prevLen === undefined} onClick={() => prevLen !== undefined && setQty(l.key, salesUnits(prevLen, l.unit))}>−</button>
                              {formatMeter(meters)}
                              <button type="button" aria-label="Mehr" className="px-1 disabled:opacity-40" disabled={nextLen === undefined} onClick={() => nextLen !== undefined && setQty(l.key, salesUnits(nextLen, l.unit))}>+</button>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-2">
                              <button type="button" aria-label="Weniger" className="px-1" onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                              {l.qty}
                              <button type="button" aria-label="Mehr" className="px-1" onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                            </span>
                          ))}
                          <button type="button" className="text-muted-foreground underline-offset-4 hover:underline" onClick={() => removeLine(l.key)}>Entfernen</button>
                        </div>
                      </div>
                      <p className="text-sm font-medium">{l.unitPrice === 0 ? "0 €" : formatPrice(l.unitPrice * l.qty)}</p>
                    </li>
                  );
                })}
              </ul>
              <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between"><dt>Zwischensumme</dt><dd>{formatPrice(total)}</dd></div>
                <div className="flex justify-between"><dt>Versand</dt><dd className="text-muted-foreground">folgt</dd></div>
                <div className="flex items-baseline justify-between border-t border-border pt-3">
                  <dt>Gesamt (inkl. MwSt., Demo)</dt>
                  <dd className="font-display text-3xl">{formatPrice(total)}</dd>
                </div>
              </dl>
              <Button type="submit" size="lg" className="mt-6 h-12 w-full rounded-full">Jetzt kaufen (Entwurf)</Button>
              <p className="mt-3 text-xs text-muted-foreground">Prototyp: Es wird nichts bestellt und nichts bezahlt.</p>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
