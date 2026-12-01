import { LiveMaterials } from "@/components/shop/LiveMaterials";
import { shopifyProductsOptions } from "@/lib/shopify";
import { createFileRoute } from "@tanstack/react-router";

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
