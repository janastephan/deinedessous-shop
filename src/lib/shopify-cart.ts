import { create } from "zustand";
import { persist } from "zustand/middleware";
import { cartMutation, createShopifyCart, fetchShopifyCart, formatCheckoutUrl, type ShopifyCart } from "./shopify";
type CartState = {
  cart: ShopifyCart | null; open: boolean; busy: boolean; error: string | null;
  setOpen: (open: boolean) => void; add: (variantId: string, quantity: number) => Promise<boolean>;
  update: (lineId: string, quantity: number) => Promise<void>; remove: (lineId: string) => Promise<void>;
  syncCart: () => Promise<void>; clear: () => Promise<void>;
};
export const useShopifyCart = create<CartState>()(persist((set, get) => {
  const run = async (action: () => Promise<ShopifyCart | null>) => {
    if (get().busy) return false;
    set({ busy: true, error: null });
    try { const cart = await action(); set({ cart: cart ? { ...cart, checkoutUrl: formatCheckoutUrl(cart.checkoutUrl) } : null }); return true; }
    catch (error) {
      const message = error instanceof Error ? error.message : "Warenkorb konnte nicht aktualisiert werden.";
      if (/cart not found|does not exist/i.test(message)) set({ cart: null });
      set({ error: message }); return false;
    } finally { set({ busy: false }); }
  };
  return {
    cart: null, open: false, busy: false, error: null, setOpen: (open) => set({ open }),
    add: async (variantId, quantity) => {
      if (!variantId.startsWith("gid://shopify/ProductVariant/") || !Number.isInteger(quantity) || quantity < 1) return false;
      return run(async () => {
        const cart = get().cart;
        if (!cart) return createShopifyCart([{ merchandiseId: variantId, quantity }]);
        const line = cart.lines.nodes.find((l) => l.merchandise.id === variantId);
        return line ? cartMutation("cartLinesUpdate", { cartId: cart.id, lines: [{ id: line.id, quantity: line.quantity + quantity }] }) : cartMutation("cartLinesAdd", { cartId: cart.id, lines: [{ merchandiseId: variantId, quantity }] });
      });
    },
    update: async (lineId, quantity) => { if (quantity <= 0) return get().remove(lineId); if (!Number.isInteger(quantity)) return; await run(() => cartMutation("cartLinesUpdate", { cartId: get().cart?.id, lines: [{ id: lineId, quantity }] })); },
    remove: async (lineId) => { await run(() => cartMutation("cartLinesRemove", { cartId: get().cart?.id, lineIds: [lineId] })); },
    clear: async () => { const cart = get().cart; if (!cart) return; await run(() => cartMutation("cartLinesRemove", { cartId: cart.id, lineIds: cart.lines.nodes.map((l) => l.id) })); },
    syncCart: async () => { const id = get().cart?.id; if (id) await run(() => fetchShopifyCart(id)); },
  };
}, { name: "dd-shopify-cart", skipHydration: true, partialize: (state) => ({ cart: state.cart }) }));