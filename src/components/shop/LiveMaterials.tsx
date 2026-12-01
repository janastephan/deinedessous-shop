import { useSuspenseQuery } from "@tanstack/react-query";
import { shopifyProductsOptions, type ShopifyProduct } from "@/lib/shopify";
import { materialCategory } from "@/lib/shopify-materials";
import { getMaterialGroup } from "@/data/material-groups";
import { CATEGORIES, COLORS, PRODUCTS, colorLabel } from "@/data/catalog";
import { PROJECTS } from "@/data/projects";
import { demoCatalogProducts, demoCategoryOptions, demoColorOptions } from "@/lib/material-catalog";
import { matchingMaterialColor } from "@/lib/material-filters";
import { PATTERN_LEVELS, PATTERN_PROJECT_TYPES } from "@/lib/pattern-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RotateCcw } from "lucide-react";
import { ShopifyProductCard } from "./ShopifyProductCard";
import { MaterialCard } from "./MaterialCard";

type Filters = { category?: string; project?: string; level?: string; experience?: string; rows?: string; code?: string; color?: string };
type Option = { value: string; label: string };

const COLOR_OPTION = /^(farbe|color|colour)$/i;

/** Live-Farbe passt auch, wenn der Filterwert ein Demo-Farb-Id oder die deutsche Farbbezeichnung ist. */
function liveMatchesColor(product: ShopifyProduct, value: string) {
  const label = COLORS.find((c) => c.id === value)?.label ?? value;
  return product.variants.nodes.some((v) => v.selectedOptions.some((o) => COLOR_OPTION.test(o.name)
    && (o.value === value || o.value.toLocaleLowerCase() === label.toLocaleLowerCase())));
}

/** Shopify-Farbwerte auf die Demo-Farb-Ids zurückführen, damit eine Auswahl beide Quellen trifft. */
function normalizeLiveColor(value: string): string {
  return COLORS.find((c) => colorLabel(c.id).toLocaleLowerCase() === value.toLocaleLowerCase())?.id ?? value;
}

/**
 * Materialien-Listen: live Shopify-Artikel und die Beispielartikel des
 * Demo-Katalogs. Demo-Artikel sind als solche gekennzeichnet und nicht bestellbar.
 */
export function LiveMaterials({ group, filters, setFilters }: { group?: string; filters: Filters; setFilters: (filters: Filters) => void }) {
  const { data: products } = useSuspenseQuery(shopifyProductsOptions);
  const g = group ? getMaterialGroup(group) : undefined;

  const liveInGroup = products.filter((p) => !g
    || g.categories.some((c) => c === materialCategory(p))
    || p.tags.includes(`material-group:${g.slug}`));
  const live = liveInGroup.filter((p) => (!filters.category || materialCategory(p) === filters.category)
    && (!filters.project || p.project?.value === filters.project)
    && (!filters.level || p.level?.value === filters.level)
    && (!filters.experience || p.level?.value === filters.experience)
    && (!filters.rows || p.rows?.value === filters.rows)
    && (!filters.code || p.colorCode?.value?.toLocaleLowerCase() === filters.code.trim().toLocaleLowerCase())
    && (!filters.color || liveMatchesColor(p, filters.color)));
  const demo = demoCatalogProducts(PRODUCTS, PROJECTS, g, filters);

  const categoryValues = new Map<string, string>();
  for (const o of demoCategoryOptions(PRODUCTS, g)) categoryValues.set(o.value, o.label);
  for (const p of liveInGroup) {
    const value = materialCategory(p);
    if (!categoryValues.has(value)) categoryValues.set(value, CATEGORIES.find((c) => c.id === value)?.label ?? value);
  }
  const colorValues = new Map<string, string>();
  for (const o of demoColorOptions(PRODUCTS, g)) colorValues.set(o.value, o.label);
  for (const p of liveInGroup) {
    for (const v of p.variants.nodes) {
      for (const o of v.selectedOptions) {
        if (!COLOR_OPTION.test(o.name)) continue;
        const value = normalizeLiveColor(o.value);
        if (!colorValues.has(value)) colorValues.set(value, o.value);
      }
    }
  }

  const options: { key: keyof Filters; label: string; values: Option[] }[] = [
    { key: "category", label: "Kategorie", values: [...categoryValues].map(([value, label]) => ({ value, label })) },
    ...(!group || group === "schnittmuster" ? [
      { key: "project" as const, label: "Nach Projekt", values: [...PATTERN_PROJECT_TYPES] },
      { key: "level" as const, label: "Nach Cup-Teilung", values: [...PATTERN_LEVELS] },
    ] : []),
    ...(!group ? [{ key: "experience" as const, label: "Nach Erfahrung", values: [...PATTERN_LEVELS] }] : []),
    { key: "color", label: "Nach Farbe", values: [...colorValues].map(([value, label]) => ({ value, label })) },
    ...(group === "verschluesse" ? [{ key: "rows" as const, label: "Nach Reihen", values: [1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}-reihig` })) }] : []),
  ];

  const total = live.length + demo.length;

  return <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
    <p className="eyebrow">Materialien</p>
    <h1 className="mt-2 text-4xl sm:text-6xl">{g?.label ?? "Alle Materialien"}</h1>
    {g && <p className="mt-4 max-w-2xl text-muted-foreground">{g.intro}</p>}

    <div className="mt-8 border-y border-border py-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {options.map((o) => <div key={o.key}>
          <p id={`live-${o.key}`} className="mb-2 text-sm">{o.label}</p>
          <Select value={filters[o.key] || "all"} onValueChange={(value) => setFilters({ ...filters, [o.key]: value === "all" ? "" : value })}>
            <SelectTrigger aria-labelledby={`live-${o.key}`}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Alle</SelectItem>
              {o.values.map((v) => <SelectItem key={v.value} value={v.value}>{v.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>)}
        <div>
          <label htmlFor="live-code" className="mb-2 block text-sm">Nach Farbcode</label>
          <Input id="live-code" value={filters.code ?? ""} onChange={(e) => setFilters({ ...filters, code: e.target.value })} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Button variant="ghost" size="icon" aria-label="Filter zurücksetzen" onClick={() => setFilters({})}><RotateCcw /></Button>
        <p className="text-sm text-muted-foreground">{total} Materialien</p>
      </div>
      {!liveInGroup.some((p) => p.colorCode) && !PRODUCTS.some((p) => p.colorCodes) && <p className="mt-2 text-xs text-muted-foreground">Hersteller-Farbcodes sind noch nicht hinterlegt.</p>}
      {demo.length > 0 && <p className="mt-2 text-xs text-muted-foreground">Beispielartikel aus dem Demo-Katalog: Preise sind Beispiele, bestellbar ist erst mit der Shopify-Anbindung.</p>}
    </div>

    {total === 0 && <p className="mt-10 text-muted-foreground">
      Keine Materialien gefunden.{products.length === 0 ? " Aktuell sind keine Shopify-Produkte für diesen Verkaufskanal freigegeben." : " Für diese Auswahl sind noch keine Materialien hinterlegt."}
    </p>}

    <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {live.map((p) => <ShopifyProductCard key={p.id} product={p} />)}
      {demo.map((p) => <MaterialCard key={p.id} product={p} showCategory={!group} thumbColor={matchingMaterialColor(p, filters.color, filters.code)} />)}
    </div>
  </section>;
}
