import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CATEGORIES, COLORS, PRODUCTS, colorLabel } from "@/data/catalog";
import { COLOR_FILTER_GROUPS, MATERIAL_GROUPS, getMaterialGroup } from "@/data/material-groups";
import { formatPrice } from "@/lib/configurator";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";
import { PROJECTS } from "@/data/projects";
import { filterPatterns, PATTERN_LEVELS, PATTERN_PROJECT_TYPES } from "@/lib/pattern-filters";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { filterMaterials, matchingMaterialColor } from "@/lib/material-filters";

export const Route = createFileRoute("/materialien/$group")({
  validateSearch: (search: Record<string, unknown>): { project?: string; level?: string; color?: string; code?: string; rows?: number; category?: string } => ({
    ...([1, 2, 3, 4, 5].includes(Number(search["rows"])) ? { rows: Number(search["rows"]) } : {}),
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
    ...(typeof search["project"] === "string" ? { project: search["project"] } : {}),
    ...(typeof search["level"] === "string" || typeof search["level"] === "number" ? { level: String(search["level"]) } : {}),
    ...(typeof search["color"] === "string" ? { color: search["color"] } : {}),
    ...(typeof search["code"] === "string" || typeof search["code"] === "number" ? { code: String(search["code"]) } : {}),
  }),
  loader: ({ params }) => {
    const group = getMaterialGroup(params.group);
    if (!group) throw notFound();
    return { label: group.label };
  },
  head: ({ loaderData }) => {
    const label = loaderData?.label ?? "Materialien";
    return {
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title: `${label} einzeln kaufen – Deine Dessous` },
        { name: "description", content: `${label} für deine Dessous-Projekte – einzeln kaufbar, auch ohne Projekt. (Demo-Produkte)` },
        { property: "og:title", content: `${label} – Deine Dessous` },
        { property: "og:description", content: `${label} für deine Dessous-Projekte – einzeln kaufbar, auch ohne Projekt.` },
      ],
    };
  },
  notFoundComponent: GroupNotFound,
  component: MaterialGroupPage,
});

function GroupNotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center lg:px-8">
      <h1 className="text-4xl">Diese Materialgruppe gibt es nicht.</h1>
      <Link to="/materialien" className="mt-4 inline-block text-primary underline-offset-4 hover:underline">Alle Einzelmaterialien →</Link>
    </section>
  );
}

function MaterialGroupPage() {
  const { group } = Route.useParams();
  const { project, level, color, code, rows, category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const isPatterns = group === "schnittmuster";
  const hasColorFilters = COLOR_FILTER_GROUPS.includes(group);
  const activeColor = COLORS.some((option) => option.id === color) ? color : "";
  const activeProject = PATTERN_PROJECT_TYPES.some((option) => option.value === project) ? project : "";
  const activeLevel = PATTERN_LEVELS.some((option) => option.value === level) ? level : "";
  const g = getMaterialGroup(group);
  if (!g) return <GroupNotFound />;
  const groupItems = PRODUCTS.filter((p) =>
    (g.categories.includes(p.category) || g.extraProducts?.includes(p.id)) && !g.excludeProducts?.includes(p.id),
  );
  const categoryItems = category && g.categories.some((c) => c === category) ? groupItems.filter((p) => p.category === category) : groupItems;
  const items = isPatterns ? filterPatterns(categoryItems, PROJECTS, activeProject, activeLevel)
    : hasColorFilters ? filterMaterials(categoryItems, activeColor, code, group === "verschluesse" ? rows : undefined) : categoryItems;
  const hasCodes = groupItems.some((product) => Object.values(product.colorCodes ?? {}).some(Boolean));
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="eyebrow"><Link to="/materialien" className="hover:text-primary">Materialien</Link> · {g.label}</p>
      <h1 className="mt-2 text-4xl sm:text-6xl">{g.label}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{g.intro}</p>
      <p className="mt-2 text-xs text-muted-foreground">Demo-Produkte: Preise und Bestände sind Beispiele.</p>
      {isPatterns ? <div className="mt-8 flex flex-wrap items-end gap-4 border-y border-border py-5">
        <div className="w-full sm:w-52">
          <p id="pattern-project-label" className="mb-2 text-sm font-medium">Nach Projekt</p>
          <Select value={activeProject || "all"} onValueChange={(value) => navigate({ search: (prev) => ({ ...prev, project: value === "all" ? "" : value }), resetScroll: false })}>
            <SelectTrigger aria-labelledby="pattern-project-label"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">Alle Projekte</SelectItem>{PATTERN_PROJECT_TYPES.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="w-full sm:w-52">
          <p id="pattern-level-label" className="mb-2 text-sm font-medium">Nach Schwierigkeitslevel</p>
          <Select value={activeLevel || "all"} onValueChange={(value) => navigate({ search: (prev) => ({ ...prev, level: value === "all" ? "" : value }), resetScroll: false })}>
            <SelectTrigger aria-labelledby="pattern-level-label"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">Alle Level</SelectItem>{PATTERN_LEVELS.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <Button variant="ghost" size="icon" aria-label="Filter zurücksetzen" title="Filter zurücksetzen" disabled={!activeProject && !activeLevel} onClick={() => navigate({ search: { project: "", level: "" }, resetScroll: false })}><RotateCcw /></Button>
        <p className="self-center text-sm text-muted-foreground" aria-live="polite">{items.length} Schnittmuster</p>
      </div> : <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.filter((c) => g.categories.includes(c.id)).map((c) => (
          <Button key={c.id} variant={category === c.id ? "default" : "outline"} className="rounded-full" onClick={() => navigate({ search: (prev) => ({ ...prev, category: category === c.id ? "" : c.id }), resetScroll: false })}>{c.label}</Button>
        ))}
      </div>}
      {hasColorFilters && <div className="mt-8 border-y border-border py-5">
        <div className="flex flex-wrap items-end gap-4">
          <div className="w-full sm:w-52">
            <p id="material-color-label" className="mb-2 text-sm font-medium">Nach Farbe</p>
            <Select value={activeColor || "all"} onValueChange={(value) => navigate({ search: (prev) => ({ ...prev, color: value === "all" ? "" : value }), resetScroll: false })}>
              <SelectTrigger aria-labelledby="material-color-label"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">Alle Farben</SelectItem>{COLORS.map((option) => <SelectItem key={option.id} value={option.id}><span className="flex items-center gap-2"><Swatch color={option.id} className="size-4" />{option.label}</span></SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="w-full sm:w-52">
            <label htmlFor="material-code" className="mb-2 block text-sm font-medium">Nach Farbcode</label>
            <Input id="material-code" placeholder="Farbcode eingeben" value={code ?? ""} maxLength={80} onChange={(event) => navigate({ search: (prev) => ({ ...prev, code: event.target.value }), resetScroll: false, replace: true })} />
          </div>
          {group === "verschluesse" && <div className="w-full sm:w-52">
            <p id="material-rows-label" className="mb-2 text-sm font-medium">Nach Reihen</p>
            <Select value={rows ? String(rows) : "all"} onValueChange={(value) => navigate({ search: (prev) => { const { rows: oldRows, ...rest } = prev; return value === "all" ? rest : { ...rest, rows: Number(value) }; }, resetScroll: false })}>
              <SelectTrigger aria-labelledby="material-rows-label"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">Alle Reihen</SelectItem>{[1, 2, 3, 4, 5].map((n) => <SelectItem key={n} value={String(n)}>{n}-reihig</SelectItem>)}</SelectContent>
            </Select>
          </div>}
          <Button variant="ghost" size="icon" aria-label="Filter zurücksetzen" title="Filter zurücksetzen" disabled={!activeColor && !code && !rows && !category} onClick={() => navigate({ search: {}, resetScroll: false })}><RotateCcw /></Button>
          <p className="self-center text-sm text-muted-foreground" aria-live="polite">{items.length} Materialien</p>
        </div>
        {!hasCodes && <p className="mt-3 text-xs text-muted-foreground">Hersteller-Farbcodes sind noch nicht hinterlegt.</p>}
      </div>}
      {items.length === 0 && <p className="mt-10 text-muted-foreground">{isPatterns ? "Für diese Auswahl sind noch keine Schnittmuster hinterlegt." : "Für diese Auswahl sind noch keine Materialien hinterlegt."}</p>}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <Link key={p.id} to="/materialien/artikel/$id" params={{ id: p.id }} className="group block overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md">
            <ProductThumb product={p} color={hasColorFilters ? matchingMaterialColor(p, activeColor, code) : p.colors[0]} className="aspect-square w-full" />
            <div className="p-4">
              <p className="eyebrow">{CATEGORIES.find((c) => c.id === p.category)?.label}</p>
              <h3 className="mt-1 font-sans text-sm font-normal group-hover:text-primary">{p.name}</h3>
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
