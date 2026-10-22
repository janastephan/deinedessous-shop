import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ShoppingBag } from "lucide-react";
import type { ColorId, Product } from "@/data/types";
import { CATEGORIES, colorLabel } from "@/data/catalog";
import { formatPrice } from "@/lib/configurator";
import { salesLengths, salesUnits } from "@/lib/material-units";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";

/** Material card for the catalog lists: image and name lead to the product page, with grey "Mehr erfahren" and a "Jetzt kaufen" button. */
export function MaterialCard({ product, thumbColor, showCategory }: { product: Product; thumbColor?: ColorId | undefined; showCategory?: boolean }) {
  const { addLines, setOpen } = useCart();
  const color = product.colors[0];
  const lengths = salesLengths(product);
  const buy = () => {
    toast.error("Dieser Demoartikel ist noch nicht mit Shopify verknüpft.");
    return;
    addLines([{
      key: `${product.id}:${color ?? "-"}`,
      productId: product.id,
      name: product.name,
      color,
      qty: lengths ? salesUnits(lengths[0]!, product.unit) : 1,
      unit: product.unit,
      unitPrice: product.price,
    }]);
    toast.success(`${product.name} liegt im Warenkorb.`);
    setOpen(true);
  };
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md">
      <Link to="/materialien/artikel/$id" params={{ id: product.id }} className="block">
        <ProductThumb product={product} color={thumbColor} className="aspect-square w-full" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {showCategory && <p className="eyebrow">{CATEGORIES.find((c) => c.id === product.category)?.label}</p>}
        <Link to="/materialien/artikel/$id" params={{ id: product.id }} className="mt-0.5">
          <h3 className="font-sans text-sm font-normal group-hover:text-primary">{product.name}</h3>
        </Link>
        <div className="mt-2 flex flex-wrap gap-1">{product.colors.map((c) => <Swatch key={c} color={c} className="size-4" />)}</div>
        <p className="sr-only">{product.colors.map(colorLabel).join(", ")}</p>
        <div className="mt-2 flex justify-between">
          <span>{formatPrice(product.price)} <span className="text-xs text-muted-foreground">/ {product.unit}</span></span>
          <StockBadge stock={product.stock} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button variant="secondary" className="rounded-full" asChild>
            <Link to="/materialien/artikel/$id" params={{ id: product.id }}>Mehr erfahren</Link>
          </Button>
          <Button className="rounded-full" disabled onClick={buy}>
            <ShoppingBag /> Jetzt kaufen
          </Button>
        </div>
      </div>
    </div>
  );
}
