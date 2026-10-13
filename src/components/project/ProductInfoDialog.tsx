import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES, colorLabel, formatPriceSafe } from "./product-info-helpers";
import { ProductThumb } from "@/components/shop/ProductThumb";
import type { ColorId, Product } from "@/data/types";

/** Product detail window: video placeholder + stored product facts (missing facts are marked "folgt"). */
export function ProductInfoDialog({ product, color, open, onOpenChange }: {
  product: Product | null;
  color: ColorId | undefined;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  if (!product) return null;
  const facts: [string, string | undefined][] = [
    ["Kategorie", CATEGORIES.find((c) => c.id === product.category)?.label],
    ["Farbe", color ? colorLabel(color) : "Universell"],
    ["Verkaufseinheit", product.unit],
    ["Preis", formatPriceSafe(product.price)],
    ["Materialzusammensetzung", product.composition],
    ["Dehnung", product.stretch],
    ["Breite / Maße", product.dimensions],
    ["Pflegehinweis", product.care],
  ];
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{product.name}</DialogTitle>
          <DialogDescription>{product.description ?? "Produktbeschreibung folgt."}</DialogDescription>
        </DialogHeader>
        <div className="relative overflow-hidden rounded-lg">
          <ProductThumb product={product} color={color} className="aspect-video w-full" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-foreground/30">
            <span className="flex size-14 items-center justify-center rounded-full bg-background/90">
              <Play className="size-6 fill-primary text-primary" />
            </span>
            <span className="rounded bg-background/90 px-2 py-1 text-xs">Produktvideo folgt – Platzhalter</span>
          </div>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border text-sm">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[11rem_1fr] gap-3 bg-background px-3 py-2">
              <dt className="text-muted-foreground">{k}</dt>
              <dd>{v ?? <span className="text-muted-foreground italic">folgt</span>}</dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  );
}
