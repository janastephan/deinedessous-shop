import { useSuspenseQuery } from "@tanstack/react-query";
import { shopifyProductsOptions, type ShopifyProduct } from "@/lib/shopify";
import { materialCategory } from "@/lib/shopify-materials";
import { getMaterialGroup } from "@/data/material-groups";
import { CATEGORIES } from "@/data/catalog";
import { PATTERN_LEVELS, PATTERN_PROJECT_TYPES } from "@/lib/pattern-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RotateCcw } from "lucide-react";
import { ShopifyProductCard } from "./ShopifyProductCard";
type Filters = { category?: string; project?: string; level?: string; experience?: string; rows?: string; code?: string; color?: string };
export function LiveMaterials({ group, filters, setFilters }: { group?: string; filters: Filters; setFilters: (filters: Filters) => void }) {
  const { data: products } = useSuspenseQuery(shopifyProductsOptions);
  const g = group ? getMaterialGroup(group) : undefined;
  const inGroup = (p: ShopifyProduct) => !g || g.categories.some((c) => c === materialCategory(p)) || p.tags.includes(`material-group:${g.slug}`);
  const all = products.filter(inGroup);
  const options = [
    { key: "category", label: "Kategorie", values: CATEGORIES.filter((c) => all.some((p) => materialCategory(p) === c.id)).map((c) => ({ value: c.id, label: c.label })) },
    ...(!group || group === "schnittmuster" ? [{ key: "project", label: "Nach Projekt", values: PATTERN_PROJECT_TYPES }, { key: "level", label: "Nach Cup-Teilung", values: PATTERN_LEVELS }] : []),
    ...(!group ? [{ key: "experience", label: "Nach Erfahrung", values: PATTERN_LEVELS }] : []),
    { key: "color", label: "Nach Farbe", values: [...new Set(all.flatMap((p) => p.variants.nodes.flatMap((v) => v.selectedOptions.filter((o) => /^(farbe|color|colour)$/i.test(o.name)).map((o) => o.value))))].map((value) => ({ value, label: value })) },
    ...(group === "verschluesse" ? [{ key: "rows", label: "Nach Reihen", values: [1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}-reihig` })) }] : []),
  ];
  const items = all.filter((p) => (!filters.category || materialCategory(p) === filters.category)
    && (!filters.project || p.project?.value === filters.project)
    && (!filters.level || p.level?.value === filters.level)
    && (!filters.experience || p.level?.value === filters.experience)
    && (!filters.rows || p.rows?.value === filters.rows)
    && (!filters.code || p.colorCode?.value?.toLocaleLowerCase() === filters.code.trim().toLocaleLowerCase())
    && (!filters.color || p.variants.nodes.some((v) => v.selectedOptions.some((o) => /^(farbe|color|colour)$/i.test(o.name) && o.value === filters.color))));
  return <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
    <p className="eyebrow">Materialien</p><h1 className="mt-2 text-4xl sm:text-6xl">{g?.label ?? "Alle Materialien"}</h1>
    {g && <p className="mt-4 max-w-2xl text-muted-foreground">{g.intro}</p>}
    <div className="mt-8 border-y border-border py-5"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {options.map((o) => <div key={o.key}><p id={`live-${o.key}`} className="mb-2 text-sm">{o.label}</p><Select value={filters[o.key as keyof Filters] || "all"} onValueChange={(value) => setFilters({ ...filters, [o.key]: value === "all" ? "" : value })}><SelectTrigger aria-labelledby={`live-${o.key}`}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">Alle</SelectItem>{o.values.map((v) => <SelectItem key={v.value} value={v.value}>{v.label}</SelectItem>)}</SelectContent></Select></div>)}
      <div><label htmlFor="live-code" className="mb-2 block text-sm">Nach Farbcode</label><Input id="live-code" value={filters.code ?? ""} onChange={(e) => setFilters({ ...filters, code: e.target.value })} /></div>
    </div><div className="mt-4 flex items-center gap-3"><Button variant="ghost" size="icon" aria-label="Filter zurücksetzen" onClick={() => setFilters({})}><RotateCcw /></Button><p className="text-sm text-muted-foreground">{items.length} Materialien</p></div>
    {!all.some((p) => p.colorCode) && <p className="mt-2 text-xs text-muted-foreground">Hersteller-Farbcodes sind noch nicht hinterlegt.</p>}</div>
    {items.length === 0 && <p className="mt-10 text-muted-foreground">Keine Produkte gefunden.{products.length === 0 ? " Aktuell sind keine Shopify-Produkte für diesen Verkaufskanal freigegeben." : " Für diese Auswahl sind noch keine Materialien hinterlegt."}</p>}
    <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">{items.map((p) => <ShopifyProductCard key={p.id} product={p} />)}</div>
  </section>;
}