import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money, type ShopifyProduct } from "@/lib/shopify";
import { useShopifyCart } from "@/lib/shopify-cart";
import { liveLengths, quantityForLength } from "@/lib/shopify-materials";
export function ShopifyProductCard({ product }: { product: ShopifyProduct }) {
  const { add, setOpen, busy } = useShopifyCart();
  const lengths = liveLengths(product);
  const variant = product.variants.nodes.find((v) => v.availableForSale && quantityForLength(product, v, lengths?.[0]) !== undefined);
  const first = variant ?? product.variants.nodes[0];
  const image = product.images.nodes[0];
  return <article className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card">
    <Link to="/materialien/artikel/$id" params={{ id: product.handle }} className="block aspect-square bg-muted">
      {image ? <img src={image.url} alt={image.altText ?? product.title} className="size-full object-cover" /> : <span className="flex h-full items-center justify-center text-sm text-muted-foreground">Noch kein Produktbild</span>}
    </Link>
    <div className="flex flex-1 flex-col p-4">
      <Link to="/materialien/artikel/$id" params={{ id: product.handle }}><h2 className="font-sans text-base">{product.title}</h2></Link>
      {product.description && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>}
      {first && <p className="mt-3">{money(first.price)}{product.unit && <span className="text-xs text-muted-foreground"> / {product.unit.value}</span>}</p>}
      <div className="mt-auto grid gap-2 pt-4 sm:grid-cols-2">
        <Button variant="secondary" asChild><Link to="/materialien/artikel/$id" params={{ id: product.handle }}>Mehr erfahren</Link></Button>
        <Button disabled={!variant || busy} onClick={async () => { if (!variant) return; const quantity = quantityForLength(product, variant, lengths?.[0]); if (quantity && await add(variant.id, quantity)) setOpen(true); }}><ShoppingBag /> Jetzt kaufen</Button>
      </div>
    </div>
  </article>;
}