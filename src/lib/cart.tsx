import { createContext, useContext, useEffect, useMemo, useState, type Context, type ReactNode } from "react";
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
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  const value = useMemo<CartCtx>(() => {
    const update = (fn: (l: CartLine[]) => CartLine[]) => setLines((l) => pruneCourses(fn(l)));
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.unitPrice, 0),
      open,
      setOpen,
      addLines: (incoming) => update((l) => mergeLines(l, incoming)),
      removeLine: (key) => update((l) => l.filter((x) => x.key !== key)),
      setQty: (key, qty) =>
        update((l) => (qty <= 0 ? l.filter((x) => x.key !== key) : l.map((x) => (x.key === key ? { ...x, qty } : x)))),
      addCourse: (productId) => {
        const p = getProduct(productId);
        update((l) =>
          mergeLines(l, [{ key: `${p.id}:-`, productId: p.id, name: p.name, qty: 1, unit: p.unit, unitPrice: 0, note: "Kostenlos zum Schnittmuster" }]),
        );
      },
      clear: () => setLines([]),
    };
  }, [lines, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
