import { cn } from "@/lib/utils";
import type { ColorId, Product } from "@/data/types";
import { Scissors, Sparkles, Circle, FileText, PlayCircle } from "lucide-react";

const TEXTURED = new Set(["spitze", "lycra", "powernet", "charmeuse", "cupfutter"]);

/** Placeholder product image: colour swatch with category texture. Replace with product.image later. */
export function ProductThumb({ product, color, className }: { product: Product; color?: ColorId | undefined; className?: string | undefined }) {
  if (product.image) {
    return <img src={product.image} alt={product.name} loading="lazy" className={cn("object-cover", className)} />;
  }
  const bg = color ? `var(--swatch-${color})` : "var(--swatch-neutral)";
  const Icon =
    product.category === "schnittmuster" ? FileText
    : product.category === "kurs" ? PlayCircle
    : product.category === "zubehoer" ? Scissors
    : ["verschluesse", "ringe-schieber", "buegel"].includes(product.category) ? Circle
    : Sparkles;
  const textured = TEXTURED.has(product.category);
  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{ background: product.category === "schnittmuster" || product.category === "kurs" ? "var(--rose-soft)" : bg }}
      aria-hidden
    >
      {textured && <div className="lace-texture absolute inset-0 opacity-60" />}
      {!textured && <Icon className="relative size-1/3 text-primary opacity-70 mix-blend-difference" strokeWidth={1.25} />}
    </div>
  );
}

export function Swatch({ color, className }: { color: ColorId; className?: string }) {
  return (
    <span
      className={cn("inline-block rounded-full border border-border", className)}
      style={{ background: `var(--swatch-${color})` }}
    />
  );
}

export function StockBadge({ stock }: { stock: Product["stock"] }) {
  const map = {
    in_stock: { t: "Auf Lager", c: "bg-success" },
    low: { t: "Nur noch wenige", c: "bg-warning" },
    out: { t: "Bald wieder da", c: "bg-muted-foreground" },
  }[stock];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className={cn("size-1.5 rounded-full", map.c)} />
      {map.t}
    </span>
  );
}
