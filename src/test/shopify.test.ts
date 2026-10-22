import { beforeEach, describe, expect, it, vi } from "vitest";
import { formatCheckoutUrl, type ShopifyProduct, type ShopifyCart } from "@/lib/shopify";
import { liveLengths, quantityForLength } from "@/lib/shopify-materials";
import { useShopifyCart } from "@/lib/shopify-cart";
const product = (category: string): ShopifyProduct => ({ id: "test", handle: "test", title: "test", description: "", productType: category, tags: [], images: { nodes: [] }, variants: { nodes: [] }, category: null, unit: { value: "10 cm" }, project: null, level: null, colorCode: null, rows: null });
const variant = { id: "gid://shopify/ProductVariant/1", title: "test", availableForSale: true, price: { amount: "2", currencyCode: "EUR" }, selectedOptions: [] };
describe("Shopify purchase rules", () => {
  it("only offers 0.6, 1.2, 2.8 and 5 metres for elastics", () => { expect(liveLengths(product("traegergummi"))).toEqual([0.6, 1.2, 2.8, 5]); expect(quantityForLength(product("traegergummi"), variant, 0.6)).toBe(6); expect(quantityForLength(product("traegergummi"), variant, 1)).toBeUndefined(); });
  it("only offers 0.5, 1, 2 and 5 metres for fabrics", () => { expect(liveLengths(product("spitze"))).toEqual([0.5, 1, 2, 5]); expect(quantityForLength(product("spitze"), variant, 0.5)).toBe(5); expect(quantityForLength(product("spitze"), variant, 0.6)).toBeUndefined(); });
  it("blocks metre articles without a known Shopify sales unit", () => { expect(quantityForLength({ ...product("spitze"), unit: null }, variant, 1)).toBeUndefined(); });
  it("adds the online store channel to Shopify's returned checkout URL", () => { const url = new URL(formatCheckoutUrl("https://checkout.example/cart?key=abc")); expect(url.searchParams.get("channel")).toBe("online_store"); expect(url.searchParams.get("key")).toBe("abc"); });
});
describe("Shopify cart API operations", () => {
  beforeEach(() => { useShopifyCart.setState({ cart: null, busy: false, error: null }); vi.restoreAllMocks(); });
  it("rejects demo IDs without contacting Shopify", async () => { const fetcher = vi.spyOn(globalThis, "fetch"); expect(await useShopifyCart.getState().add("pat-rose", 1)).toBe(false); expect(fetcher).not.toHaveBeenCalled(); });
  it("creates, adds, updates and removes through the cart API", async () => {
    const cart: ShopifyCart = { id: "cart1", checkoutUrl: "https://checkout.example/cart1", cost: { totalAmount: { amount: "2", currencyCode: "EUR" } }, lines: { nodes: [] } };
    const calls: string[] = [];
    vi.spyOn(globalThis, "fetch").mockImplementation(async (_url, init) => {
      const body = JSON.parse(String(init?.body)) as { query: string };
      const operation = ["cartCreate", "cartLinesAdd", "cartLinesUpdate", "cartLinesRemove"].find((o) => body.query.includes(`${o}(`));
      if (!operation) throw new Error("Unknown operation"); calls.push(operation);
      return new Response(JSON.stringify({ data: { [operation]: { cart, userErrors: [] } } }), { status: 200 });
    });
    await useShopifyCart.getState().add(variant.id, 1);
    await useShopifyCart.getState().add("gid://shopify/ProductVariant/2", 1);
    await useShopifyCart.getState().update("line1", 2);
    await useShopifyCart.getState().remove("line1");
    expect(calls).toEqual(["cartCreate", "cartLinesAdd", "cartLinesUpdate", "cartLinesRemove"]);
  });
});