import { LiveMaterials } from "@/components/shop/LiveMaterials";
import { shopifyProductsOptions } from "@/lib/shopify";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CATEGORIES, COLORS, PRODUCTS } from "@/data/catalog";
import { COLOR_FILTER_GROUPS, MATERIAL_GROUPS, getMaterialGroup } from "@/data/material-groups";
import { MaterialCard } from "@/components/shop/MaterialCard";
import { Swatch } from "@/components/shop/ProductThumb";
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
  loader: async ({ params, context }) => {
    const group = getMaterialGroup(params.group);
    if (!group) throw notFound();
    await context.queryClient.ensureQueryData(shopifyProductsOptions);
    return { label: group.label };
  },
  head: ({ loaderData }) => {
    const label = loaderData?.label ?? "Materialien";
    return {
      meta: [
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { title: `${label} einzeln kaufen – Deine Dessous` },
        { name: "description", content: `${label} für deine Dessous-Projekte – einzeln kaufbar, auch ohne Projekt.` },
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
  const { rows, ...search } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <LiveMaterials group={group} filters={{ ...search, ...(rows ? { rows: String(rows) } : {}) }} setFilters={({ rows, ...filters }) => navigate({ search: { ...filters, ...(rows ? { rows: Number(rows) } : {}) }, resetScroll: false })} />;
}
