import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORIES, COLORS, PRODUCTS, colorLabel } from "@/data/catalog";
import { formatPrice } from "@/lib/configurator";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";
import { PROJECTS } from "@/data/projects";
import { filterCatalog } from "@/lib/catalog-filters";
import { matchingMaterialColor } from "@/lib/material-filters";
import { PATTERN_LEVELS, PATTERN_PROJECT_TYPES } from "@/lib/pattern-filters";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

export const Route = createFileRoute("/materialien/")({
  validateSearch: (search: Record<string, unknown>): { project?: string; level?: string; experience?: string; color?: string; code?: string; category?: string } =>
    Object.fromEntries(["project", "level", "experience", "color", "code", "category"].flatMap((key) =>
      typeof search[key] === "string" || typeof search[key] === "number" ? [[key, String(search[key])]] : [])),
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Alle Einzelmaterialien – Spitze, Lycra, Gummis | Deine Dessous" },
      { name: "description", content: "Spitze, Lycra, Powernet, Gummis, Verschlüsse und Bügel einzeln kaufen." },
      { property: "og:title", content: "Alle Einzelmaterialien – Deine Dessous" },
      { property: "og:description", content: "Alle Materialien für deine Dessous einzeln entdecken." },
    ],
  }),
  component: Materials,
});

function Materials() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const cat = search.category || "alle";
  const activeColor = COLORS.some((c) => c.id === search.color) ? search.color ?? "" : "";
  const items = filterCatalog(PRODUCTS, PROJECTS, { ...search, color: activeColor });
  const update = (key: "project" | "level" | "experience" | "color", value: string) => navigate({ search: (prev) => ({ ...prev, [key]: value === "all" ? "" : value }), resetScroll: false });
  const selectors = [
    { key: "project", label: "Nach Projekt", all: "Alle Projekte", options: PATTERN_PROJECT_TYPES },
    { key: "level", label: "Nach Schwierigkeit", all: "Alle Level", options: PATTERN_LEVELS },
    { key: "experience", label: "Nach Erfahrung", all: "Alle Erfahrungslevel", options: PATTERN_LEVELS },
  ] as const;
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="eyebrow">Shop</p>
      <h1 className="mt-2 text-4xl sm:text-6xl">Alle Materialien</h1>
      <div className="mt-8 border-y border-border py-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {selectors.map((filter) => <div key={filter.key}>
            <p id={`catalog-${filter.key}`} className="mb-2 text-sm font-medium">{filter.label}</p>
            <Select value={filter.options.some((o) => o.value === search[filter.key]) ? search[filter.key] ?? "all" : "all"} onValueChange={(value) => update(filter.key, value)}>
              <SelectTrigger aria-labelledby={`catalog-${filter.key}`}><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">{filter.all}</SelectItem>{filter.options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>)}
          <div><p id="catalog-color" className="mb-2 text-sm font-medium">Nach Farbe</p>
            <Select value={activeColor || "all"} onValueChange={(value) => update("color", value)}>
              <SelectTrigger aria-labelledby="catalog-color"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">Alle Farben</SelectItem>{COLORS.map((c) => <SelectItem key={c.id} value={c.id}><span className="flex items-center gap-2"><Swatch color={c.id} className="size-4" />{c.label}</span></SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div><label htmlFor="catalog-code" className="mb-2 block text-sm font-medium">Nach Farbcode</label>
            <Input id="catalog-code" value={search.code ?? ""} placeholder="Farbcode eingeben" maxLength={80} onChange={(e) => navigate({ search: (prev) => ({ ...prev, code: e.target.value }), resetScroll: false, replace: true })} />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3"><Button variant="ghost" size="icon" aria-label="Filter zurücksetzen" title="Filter zurücksetzen" onClick={() => navigate({ search: {}, resetScroll: false })}><RotateCcw /></Button><p className="text-sm text-muted-foreground" aria-live="polite">{items.length} Materialien</p></div>
        <p className="mt-2 text-xs text-muted-foreground">Hersteller-Farbcodes sind noch nicht hinterlegt.</p>
      </div>
      <div className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 lg:flex-wrap">
        {[{ id: "alle", label: "Alle Produkte" }, ...CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id))].map((c) => (
          <Button key={c.id} variant={cat === c.id ? "default" : "outline"} onClick={() => navigate({ search: (prev) => ({ ...prev, category: c.id }), resetScroll: false })} className="shrink-0 rounded-full">{c.label}</Button>
        ))}
      </div>
      {items.length === 0 && <p className="mt-8 text-muted-foreground">Für diese Auswahl sind noch keine Materialien hinterlegt.</p>}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <Link key={p.id} to="/materialien/artikel/$id" params={{ id: p.id }} className="group block overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md">
            <ProductThumb product={p} color={matchingMaterialColor(p, activeColor, search.code)} className="aspect-square w-full" />
            <div className="p-4">
              <h3 className="font-sans text-sm font-normal group-hover:text-primary">{p.name}</h3>
              <div className="mt-2 flex flex-wrap gap-1">{p.colors.map((c) => <Swatch key={c} color={c} className="size-4" />)}</div>
              <p className="sr-only">{p.colors.map(colorLabel).join(", ")}</p>
              <div className="mt-2 flex justify-between"><span>{formatPrice(p.price)} <span className="text-xs text-muted-foreground">/ {p.unit}</span></span><StockBadge stock={p.stock} /></div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
