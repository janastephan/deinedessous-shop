import { queryOptions } from "@tanstack/react-query";

export const SHOPIFY_API_VERSION = "2026-10";
export const SHOPIFY_STORE_PERMANENT_DOMAIN = "lingerie-swim-boutique-3zmm3-gxnagjhn.myshopify.com";
const STOREFRONT_TOKEN = "20f6e6a54af7aa8fcc5e9b95bce0ff16"; // Public Storefront token, never an Admin token.
export type Money = { amount: string; currencyCode: string };
export type ShopifyVariant = { id: string; title: string; availableForSale: boolean; price: Money; selectedOptions: { name: string; value: string }[] };
export type ShopifyProduct = {
  id: string; handle: string; title: string; description: string; productType: string; tags: string[];
  images: { nodes: { url: string; altText: string | null }[] };
  variants: { nodes: ShopifyVariant[] };
  category: { value: string } | null; unit: { value: string } | null; project: { value: string } | null;
  /** Explicit custom.cup_type, never reinterpreted sewing_level. */
  level: { value: string } | null; colorCode: { value: string } | null; rows: { value: string } | null;
};
export async function storefrontApiRequest<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await fetch(`https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`, {
    method: "POST", headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) throw new Error(response.status === 402 ? "Shopify benötigt eine aktive Abrechnung. Bitte prüfe deinen Shopify-Adminbereich." : "Shopify ist gerade nicht erreichbar. Bitte versuche es erneut.");
  const result = await response.json() as { data?: T; errors?: { message: string }[] };
  if (result.errors?.length || !result.data) throw new Error("Die Shopify-Anfrage konnte nicht abgeschlossen werden.");
  return result.data;
}
const PRODUCT_FIELDS = `id handle title description productType tags images(first: 10) { nodes { url altText } }
  variants(first: 100) { nodes { id title availableForSale price { amount currencyCode } selectedOptions { name value } } }
  category: metafield(namespace: "custom", key: "material_category") { value }
  unit: metafield(namespace: "custom", key: "sales_unit") { value }
  project: metafield(namespace: "custom", key: "project_type") { value }
  level: metafield(namespace: "custom", key: "cup_type") { value }
  colorCode: metafield(namespace: "custom", key: "color_code") { value }
  rows: metafield(namespace: "custom", key: "closure_rows") { value }`;
export const shopifyProductsOptions = queryOptions({
  queryKey: ["shopify", "products"], staleTime: 60_000,
  queryFn: async () => {
    const products: ShopifyProduct[] = [];
    let after: string | null = null;
    do {
      const data: { products: { nodes: ShopifyProduct[]; pageInfo: { hasNextPage: boolean; endCursor: string } } } = await storefrontApiRequest(`query Products($after: String) { products(first: 50, after: $after) { nodes { ${PRODUCT_FIELDS} } pageInfo { hasNextPage endCursor } } }`, { after });
      products.push(...data.products.nodes);
      after = data.products.pageInfo.hasNextPage ? data.products.pageInfo.endCursor : null;
    } while (after);
    return products;
  },
});
export const shopifyProductOptions = (handle: string) => queryOptions({
  queryKey: ["shopify", "product", handle], staleTime: 60_000,
  queryFn: async () => (await storefrontApiRequest<{ product: ShopifyProduct | null }>(`query Product($handle: String!) { product(handle: $handle) { ${PRODUCT_FIELDS} } }`, { handle })).product,
});
export function money(price: Money) { return new Intl.NumberFormat("de-DE", { style: "currency", currency: price.currencyCode }).format(Number(price.amount)); }
export function formatCheckoutUrl(value: string) { const url = new URL(value); url.searchParams.set("channel", "online_store"); return url.toString(); }
export type CartProduct = Pick<ShopifyProduct, "title" | "handle" | "productType" | "tags" | "category" | "unit"> & { featuredImage: { url: string; altText: string | null } | null };
export type ShopifyCart = { id: string; checkoutUrl: string; cost: { totalAmount: Money }; lines: { nodes: { id: string; quantity: number; cost: { totalAmount: Money }; merchandise: ShopifyVariant & { product: CartProduct } }[] } };
const CART_FIELDS = `id checkoutUrl cost { totalAmount { amount currencyCode } } lines(first: 100) { nodes { id quantity cost { totalAmount { amount currencyCode } } merchandise { ... on ProductVariant { id title availableForSale price { amount currencyCode } selectedOptions { name value } product { title handle productType tags category: metafield(namespace: "custom", key: "material_category") { value } unit: metafield(namespace: "custom", key: "sales_unit") { value } featuredImage { url altText } } } } } }`;
export async function cartMutation(operation: "cartCreate" | "cartLinesAdd" | "cartLinesUpdate" | "cartLinesRemove", variables: Record<string, unknown>) {
  const declarations = operation === "cartCreate" ? "$input: CartInput!" : operation === "cartLinesRemove" ? "$cartId: ID!, $lineIds: [ID!]!" : `$cartId: ID!, $lines: [${operation === "cartLinesUpdate" ? "CartLineUpdateInput" : "CartLineInput"}!]!`;
  const args = operation === "cartCreate" ? "input: $input" : operation === "cartLinesRemove" ? "cartId: $cartId, lineIds: $lineIds" : "cartId: $cartId, lines: $lines";
  const data = await storefrontApiRequest<Record<string, { cart: ShopifyCart | null; userErrors: { message: string }[] }>>(`mutation Cart(${declarations}) { ${operation}(${args}) { cart { ${CART_FIELDS} } userErrors { message } } }`, variables);
  const result = data[operation];
  if (!result || result.userErrors.length || !result.cart) throw new Error(result?.userErrors[0]?.message ?? "Warenkorb nicht verfügbar.");
  return result.cart;
}
export const createShopifyCart = (lines: { merchandiseId: string; quantity: number }[]) => cartMutation("cartCreate", { input: { lines } });
export const fetchShopifyCart = async (id: string) => (await storefrontApiRequest<{ cart: ShopifyCart | null }>(`query Cart($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`, { id })).cart;