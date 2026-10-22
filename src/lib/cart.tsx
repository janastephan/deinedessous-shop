import { createContext, useContext, useEffect, useMemo, useState, type Context, type ReactNode } from "react";
import { useShopifyCart } from "./shopify-cart";
import { toast } from "sonner";
import { getProduct } from "@/data/catalog";
import { PROJECTS } from "@/data/projects";
import { ownPatterns } from "@/lib/configurator";
import type { CartLine } from "@/data/types";

/**
 * DEMO cart — stored in the browser only. Later replaced by Shopify Cart API
 * (cartCreate / cartLinesAdd). No orders or payments are triggered.
 */

/** Free course is only allowed while all of its project's patterns are in the cart. */
export function pruneCourses(lines: CartLine[]): CartLine[] {
  return lines.filter((l) => {
    const project = PROJECTS.find((p) => p.courseProductId === l.productId);
    if (!project) return true;
    return [...ownPatterns(project)].every((id) => lines.some((x) => x.productId === id));
  });
}

export function eligibleCourses(lines: CartLine[]) {
  return PROJECTS.filter(
    (p) => p.courseProductId && [...ownPatterns(p)].every((id) => lines.some((l) => l.productId === id)),
  ).map((p) => ({ project: p, product: getProduct(p.courseProductId!) }));
}

export function mergeLines(current: CartLine[], incoming: CartLine[]): CartLine[] {
  const map = new Map(current.map((l) => [l.key, l]));
  for (const l of incoming) {
    const ex = map.get(l.key);
    // digital goods (patterns, courses) never more than once
    const digital = getProduct(l.productId).digital;
    map.set(l.key, ex ? { ...ex, qty: digital ? 1 : ex.qty + l.qty } : l);
  }
  return [...map.values()];
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  addLines: (l: CartLine[]) => void;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  addCourse: (productId: string) => void;
  clear: () => void;
}

// Keep one context instance across hot reloads, otherwise provider and consumers diverge.
const g = globalThis as unknown as { __ddCartCtx?: React.Context<CartCtx | null> };
const Ctx = (g.__ddCartCtx ??= createContext<CartCtx | null>(null));
const KEY = "dd-demo-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const live = useShopifyCart();
  useEffect(() => {
    void useShopifyCart.persist.rehydrate().then(() => useShopifyCart.getState().syncCart());
    const onVisible = () => { if (document.visibilityState === "visible") void useShopifyCart.getState().syncCart(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);
  const unavailable = () => toast.error("Dieses Projekt ist noch nicht mit Shopify-Artikeln verknüpft und kann noch nicht bestellt werden.");
  const value: CartCtx = {
    lines: [], count: live.cart?.lines.nodes.reduce((sum, l) => sum + l.quantity, 0) ?? 0,
    total: Number(live.cart?.cost.totalAmount.amount ?? 0) * 100,
    open: live.open, setOpen: live.setOpen, addLines: unavailable, addCourse: unavailable,
    removeLine: (id) => { void live.remove(id); }, setQty: (id, qty) => { void live.update(id, qty); }, clear: () => { void live.clear(); },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
