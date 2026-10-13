import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2, PlayCircle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { eligibleCourses, useCart } from "@/lib/cart";
import { getProduct, colorLabel, COLORS } from "@/data/catalog";
import type { ColorId } from "@/data/types";
import { THREAD_ID, NEEDLES_ID } from "@/lib/configurator";
import { formatPrice } from "@/lib/configurator";
import { formatMeter, metersFor, salesLengths, salesUnits, stepLength } from "@/lib/material-units";
import { ProductThumb, Swatch } from "./ProductThumb";

export function CartDrawer() {
  const { lines, open, setOpen, total, removeLine, setQty, addCourse, clear } = useCart();
  const courses = eligibleCourses(lines);
  const { addLines } = useCart();
  const projectColor = lines.find((l) => l.color)?.color ?? "creme";
  const [threadColor, setThreadColor] = useState<ColorId | null>(null);
  const tColor: ColorId = threadColor ?? projectColor;
  const thread = getProduct(THREAD_ID);
  const needles = getProduct(NEEDLES_ID);
  const threadIn = lines.some((l) => l.key === `${THREAD_ID}:${tColor}`);
  const needlesIn = lines.some((l) => l.productId === NEEDLES_ID);
  const addThread = () => addLines([{ key: `${thread.id}:${tColor}`, productId: thread.id, name: thread.name, color: tColor, qty: 1, unit: thread.unit, unitPrice: thread.price }]);
  const addNeedles = () => addLines([{ key: `${needles.id}:-`, productId: needles.id, name: needles.name, qty: 1, unit: needles.unit, unitPrice: needles.price }]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5">
          <SheetTitle className="font-display text-2xl">Dein Warenkorb</SheetTitle>
          <p className="text-xs text-muted-foreground">Demo-Warenkorb – es wird nichts bestellt.</p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5">
          {lines.length === 0 && <p className="py-12 text-center text-muted-foreground">Dein Warenkorb ist noch leer.</p>}
          <ul className="divide-y divide-border">
            {lines.map((l) => {
              const p = getProduct(l.productId);
              const digital = p.digital;
              const lengths = salesLengths(p);
              const meters = lengths ? metersFor(l.qty, l.unit) : undefined;
              const prevLen = meters !== undefined ? stepLength(meters, lengths!, -1) : undefined;
              const nextLen = meters !== undefined ? stepLength(meters, lengths!, 1) : undefined;
              return (
                <li key={l.key} className="flex gap-3 py-4">
                  <ProductThumb product={p} color={l.color} className="size-16 shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-normal leading-snug">{l.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {[l.color && colorLabel(l.color), meters !== undefined ? formatMeter(meters) : `${l.qty} × ${l.unit}`, l.note].filter(Boolean).join(" · ")}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      {!digital && (meters !== undefined ? (
                        <div className="flex items-center rounded-full border border-border">
                          <button className="p-1.5" aria-label="Weniger" disabled={prevLen === undefined} onClick={() => prevLen !== undefined && setQty(l.key, salesUnits(prevLen, l.unit))}><Minus className="size-3" /></button>
                          <span className="w-10 text-center text-xs">{formatMeter(meters)}</span>
                          <button className="p-1.5" aria-label="Mehr" disabled={nextLen === undefined} onClick={() => nextLen !== undefined && setQty(l.key, salesUnits(nextLen, l.unit))}><Plus className="size-3" /></button>
                        </div>
                      ) : (
                        <div className="flex items-center rounded-full border border-border">
                          <button className="p-1.5" aria-label="Weniger" onClick={() => setQty(l.key, l.qty - 1)}><Minus className="size-3" /></button>
                          <span className="w-6 text-center text-xs">{l.qty}</span>
                          <button className="p-1.5" aria-label="Mehr" onClick={() => setQty(l.key, l.qty + 1)}><Plus className="size-3" /></button>
                        </div>
                      ))}
                      <button className="p-1.5 text-muted-foreground hover:text-destructive" aria-label="Entfernen" onClick={() => removeLine(l.key)}>
                        <Trash2 className="size-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-medium">{l.unitPrice === 0 ? "0 €" : formatPrice(l.unitPrice * l.qty)}</p>
                </li>
              );
            })}
          </ul>

          {courses.map(({ project, product }) => {
            const inCart = lines.some((l) => l.productId === product.id);
            return (
              <div key={product.id} className="mt-4 rounded-lg border border-rose bg-blush p-4">
                <div className="flex items-start gap-3">
                  <PlayCircle className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.25} />
                  <div className="flex-1">
                    <p className="font-display text-xl">{product.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">„Ich begleite dich Schritt für Schritt durch dein Nähprojekt – vom Zuschnitt bis zum fertigen BH.“</p>
                    <p className="mt-2 text-sm font-medium text-primary">0 € beim Kauf des Schnittmusters {project.name}</p>
                    <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm">
                      <Checkbox
                        className="size-5"
                        checked={inCart}
                        onCheckedChange={(c) => (c ? addCourse(product.id) : removeLine(`${product.id}:-`))}
                      />
                      Kostenlosen Onlinekurs hinzufügen
                    </label>
                  </div>
                </div>
              </div>
            );
          })}

          {lines.length > 0 && (
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-border bg-card p-4">
                <div className="flex gap-3">
                  <ProductThumb product={thread} color={tColor} className="size-16 shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl">Passendes Nähgarn wählen</p>
                    <p className="text-sm text-muted-foreground">{thread.name} · {formatPrice(thread.price)} · {colorLabel(tColor)}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Garnfarbe">
                  {COLORS.map((c) => (
                    <button key={c.id} type="button" aria-label={c.label} aria-pressed={tColor === c.id} title={c.label} onClick={() => setThreadColor(c.id)} className={`size-7 rounded-full p-0.5 ${tColor === c.id ? "ring-2 ring-primary" : "ring-1 ring-border"}`}>
                      <Swatch color={c.id} className="size-full" />
                    </button>
                  ))}
                </div>
                <Button variant="outline" className="mt-3 w-full rounded-full" disabled={threadIn} onClick={addThread}>
                  {threadIn ? "Nähgarn ist im Warenkorb" : `Nähgarn hinzufügen (${colorLabel(tColor)})`}
                </Button>
              </div>

              <div className="rounded-lg border border-border bg-card p-4">
                <div className="flex gap-3">
                  <ProductThumb product={needles} className="size-16 shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl">Nähnadeln</p>
                    <p className="text-sm text-muted-foreground">{needles.name} · {formatPrice(needles.price)}</p>
                    <p className="text-xs text-muted-foreground">Für elastische Stoffe – keine Fehlstiche.</p>
                  </div>
                </div>
                <Button variant="outline" className="mt-3 w-full rounded-full" disabled={needlesIn} onClick={addNeedles}>
                  {needlesIn ? "Nähnadeln sind im Warenkorb" : "Nähnadeln hinzufügen"}
                </Button>
              </div>
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="space-y-3 border-t border-border p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm">Summe (inkl. MwSt., Demo)</span>
              <span className="font-display text-2xl">{formatPrice(total)}</span>
            </div>
            <Button asChild className="h-12 w-full rounded-full" onClick={() => setOpen(false)}>
              <Link to="/kasse">Zur Kasse (Entwurf)</Link>
            </Button>
            <button className="w-full text-xs text-muted-foreground underline-offset-4 hover:underline" onClick={clear}>Warenkorb leeren</button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
