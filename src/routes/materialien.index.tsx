import { LiveMaterials } from "@/components/shop/LiveMaterials";
import { shopifyProductsOptions } from "@/lib/shopify";
import { createFileRoute } from "@tanstack/react-router";
import { CATEGORIES, COLORS, PRODUCTS } from "@/data/catalog";
import { MaterialCard } from "@/components/shop/MaterialCard";
import { Swatch } from "@/components/shop/ProductThumb";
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
  loader: ({ context }) => context.queryClient.ensureQueryData(shopifyProductsOptions),
  component: Materials,
});

function Materials() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return <LiveMaterials filters={search} setFilters={(filters) => navigate({ search: filters, resetScroll: false })} />;
}
