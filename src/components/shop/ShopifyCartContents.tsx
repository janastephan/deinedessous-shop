import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useShopifyCart } from "@/lib/shopify-cart";
import { money } from "@/lib/shopify";
import { cartQuantitySteps } from "@/lib/shopify-materials";
import { Minus, Plus, Trash2, ExternalLink, Loader2 } from "lucide-react";
export function ShopifyCartContents() {
  const { cart, busy, error, update, remove, setOpen } = useShopifyCart();
  return <>
    {error && <p role="alert" className="mb-4 text-sm text-destructive">{error}</p>}
    {!cart?.lines.nodes.length ? <div className="py-8"><p>Dein Warenkorb ist noch leer.</p><Button asChild variant="secondary" className="mt-4"><Link to="/materialien" onClick={() => setOpen(false)}>Materialien entdecken</Link></Button></div> : <>
      <ul className="divide-y divide-border">{cart.lines.nodes.map((line) => { const steps = cartQuantitySteps(line.merchandise.product, line.merchandise, line.quantity); return <li key={line.id} className="flex gap-3 py-4">
        {line.merchandise.product.featuredImage && <img src={line.merchandise.product.featuredImage.url} alt={line.merchandise.product.title} className="size-16 shrink-0 object-cover" />}
        <div className="min-w-0 flex-1"><p className="text-sm">{line.merchandise.product.title}</p><p className="text-xs text-muted-foreground">{line.merchandise.selectedOptions.map((o) => o.value).join(" · ")}</p>
          <div className="mt-2 flex items-center gap-1"><Button variant="ghost" size="icon" aria-label="Weniger" disabled={busy || steps.previous === undefined} onClick={() => steps.previous !== undefined && update(line.id, steps.previous)}><Minus /></Button><span>{steps.label}</span><Button variant="ghost" size="icon" aria-label="Mehr" disabled={busy || steps.next === undefined} onClick={() => steps.next !== undefined && update(line.id, steps.next)}><Plus /></Button><Button variant="ghost" size="icon" aria-label="Entfernen" disabled={busy} onClick={() => remove(line.id)}><Trash2 /></Button></div>
        </div><p className="text-sm">{money(line.cost.totalAmount)}</p>
      </li>; })}</ul>
      <div className="mt-6 border-t border-border pt-5"><div className="flex justify-between"><span>Zwischensumme</span><span>{money(cart.cost.totalAmount)}</span></div><p className="mt-2 text-xs text-muted-foreground">Versand und Steuern werden an der Kasse berechnet.</p><Button className="mt-4 w-full" disabled={busy} onClick={() => { window.open(cart.checkoutUrl, "_blank", "noopener,noreferrer"); setOpen(false); }}>{busy ? <Loader2 className="animate-spin" /> : <ExternalLink />} Zur Shopify-Kasse</Button></div>
    </>}
  </>;
}