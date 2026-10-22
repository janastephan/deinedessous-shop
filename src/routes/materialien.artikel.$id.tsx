import { createFileRoute } from "@tanstack/react-router";
import { LiveProductPage } from "@/components/shop/LiveProductPage";
import { shopifyProductOptions } from "@/lib/shopify";
export const Route = createFileRoute("/materialien/artikel/$id")({
  loader: ({ params, context }) => context.queryClient.ensureQueryData(shopifyProductOptions(params.id)),
  head: ({ loaderData: product }) => ({ meta: [
    { title: `${product?.title ?? "Material nicht verfügbar"} | Deine Dessous` },
    { name: "description", content: product?.description || "Materialien für deine Dessous-Projekte entdecken." },
    { property: "og:title", content: `${product?.title ?? "Material"} – Deine Dessous` },
    { property: "og:description", content: product?.description || "Materialien für deine Dessous-Projekte entdecken." },
    { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
    ...(product?.images.nodes[0]?.url.startsWith("https://") ? [
      { property: "og:image", content: product.images.nodes[0].url },
      { name: "twitter:image", content: product.images.nodes[0].url },
    ] : []),
  ] }),
  component: () => <LiveProductPage handle={Route.useParams().id} />,
});
