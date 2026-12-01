import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { shopifyProductOptions, money, type ShopifyProduct } from "@/lib/shopify";
import { liveLengths, quantityForLength } from "@/lib/shopify-materials";
import { formatMeter } from "@/lib/material-units";
import { useShopifyCart } from "@/lib/shopify-cart";
import { ReviewForm } from "@/components/shop/ReviewForm";
import { BuyPrice } from "@/components/shop/BuyPrice";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Minus, Plus } from "lucide-react";
export function LiveProductPage({ handle }: { handle: string }) {
  const { data: product } = useSuspenseQuery(shopifyProductOptions(handle));
  if (!product) return <section className="mx-auto max-w-xl px-4 py-20"><h1 className="text-4xl">Dieses Produkt ist aktuell nicht verfügbar.</h1><Button asChild variant="secondary" className="mt-6"><Link to="/materialien">Alle Materialien</Link></Button></section>;
  return <ProductDetails key={product.id} product={product} />;
}
function ProductDetails({ product }: { product: ShopifyProduct }) {
  const { add, busy, setOpen, error } = useShopifyCart();
  const [variantId, setVariantId] = useState(product.variants.nodes[0]?.id);
  const lengths = liveLengths(product);
  const [length, setLength] = useState(lengths?.[0]);
  const [quantity, setQuantity] = useState(1);
  const variant = product.variants.nodes.find((v) => v.id === variantId);
  const salesQuantity = variant ? quantityForLength(product, variant, length) : undefined;
  const totalAmount = variant && salesQuantity !== undefined
    ? { ...variant.price, amount: String(Number(variant.price.amount) * (lengths ? salesQuantity : quantity)) }
    : undefined;
  const image = product.images.nodes[0];
  return <section className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
    <Link to="/materialien" className="eyebrow">Materialien</Link>
    <div className="mt-8 grid gap-10 lg:grid-cols-2"><div>
      {image ? <img src={image.url} alt={image.altText ?? product.title} className="aspect-square w-full rounded-lg object-cover" /> : <div className="flex aspect-square items-center justify-center bg-muted text-muted-foreground">Noch kein Produktbild</div>}
      {product.images.nodes.length > 1 && <div className="mt-4 grid grid-cols-3 gap-3">{product.images.nodes.slice(1).map((i) => <img key={i.url} src={i.url} alt={i.altText ?? product.title} className="aspect-square w-full object-cover" />)}</div>}
    </div><div><h1 className="text-4xl sm:text-5xl">{product.title}</h1>
      {variant && <p className="mt-4 text-xl">{money(variant.price)}{product.unit && <span className="text-sm text-muted-foreground"> / {product.unit.value}</span>}</p>}
      {product.description && <p className="mt-6 whitespace-pre-line leading-relaxed text-muted-foreground">{product.description}</p>}
      {product.variants.nodes.length > 1 && <div className="mt-8"><p className="mb-3 text-sm">Variante</p><div className="flex flex-wrap gap-2">{product.variants.nodes.map((v) => <Button key={v.id} variant={v.id === variantId ? "default" : "outline"} aria-pressed={v.id === variantId} onClick={() => setVariantId(v.id)}>{v.title}</Button>)}</div></div>}
      {lengths ? <div className="mt-8"><p className="mb-3 text-sm">Länge</p><div className="flex flex-wrap gap-2">{lengths.map((l) => <Button key={l} variant={length === l ? "default" : "outline"} aria-pressed={length === l} onClick={() => setLength(l)}>{formatMeter(l)}</Button>)}</div>
        {salesQuantity === undefined && <p className="mt-3 text-sm text-muted-foreground">Für diese Länge ist noch keine passende Shopify-Verkaufseinheit hinterlegt.</p>}
      </div> : <div className="mt-8 flex items-center gap-3"><Button variant="outline" size="icon" aria-label="Menge verringern" disabled={quantity <= 1} onClick={() => setQuantity((q) => q - 1)}><Minus /></Button><span>{quantity}</span><Button variant="outline" size="icon" aria-label="Menge erhöhen" onClick={() => setQuantity((q) => q + 1)}><Plus /></Button></div>}
      <BuyPrice
        amount={totalAmount ? money(totalAmount) : variant ? money(variant.price) : "–"}
        unit={!totalAmount && product.unit ? product.unit.value : undefined}
        note={totalAmount && variant ? (lengths && length ? `${formatMeter(length)} · ${money(variant.price)}${product.unit ? ` / ${product.unit.value}` : ""}` : quantity > 1 ? `${quantity} × ${money(variant.price)}` : undefined) : undefined}
      >
        <Button size="lg" disabled={!variant?.availableForSale || salesQuantity === undefined || busy} onClick={async () => { if (variant && salesQuantity !== undefined && await add(variant.id, lengths ? salesQuantity : quantity)) setOpen(true); }}><ShoppingBag /> {busy ? "Wird hinzugefügt …" : "In den Warenkorb"}</Button>
      </BuyPrice>
      {variant && !variant.availableForSale && <p className="mt-3 text-sm text-muted-foreground">Aktuell nicht verfügbar.</p>}
      {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      {product.colorCode && <p className="mt-8 text-sm">Farbcode: {product.colorCode.value}</p>}
    </div></div>
    <section className="mt-16 border-t border-border pt-8"><h2 className="text-3xl">Kundinnen, die dieses Produkt gekauft haben, sagen</h2><p className="mt-4 text-muted-foreground">Noch keine Bewertungen vorhanden.</p><ReviewForm key={product.id} productName={product.title} /></section>
  </section>;
}