import { createFileRoute } from "@tanstack/react-router";
import { DemoProductPage } from "@/components/shop/DemoProductPage";
import { LiveProductPage } from "@/components/shop/LiveProductPage";
import { PRODUCTS } from "@/data/catalog";
import { shopifyProductOptions } from "@/lib/shopify";

export const Route = createFileRoute("/materialien/artikel/$id")({
  loader: async ({ params, context }) => {
    const demo = PRODUCTS.find((p) => p.id === params.id);
    if (demo) return { kind: "demo" as const, name: demo.name, description: demo.description ?? "" };
    const product = await context.queryClient.ensureQueryData(shopifyProductOptions(params.id));
    return { kind: "live" as const, name: product?.title ?? null, description: product?.description ?? "", image: product?.images.nodes[0]?.url };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.name ?? "Material nicht verfügbar";
    const description = loaderData?.description || "Materialien für deine Dessous-Projekte entdecken.";
    const image = loaderData?.kind === "live" && loaderData.image?.startsWith("https://") ? loaderData.image : undefined;
    return { meta: [
      { title: `${name} | Deine Dessous` },
      { name: "description", content: description },
      { property: "og:title", content: `${name} – Deine Dessous` },
      { property: "og:description", content: description },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
    ] };
  },
  component: MaterialArticle,
});

function MaterialArticle() {
  const { id } = Route.useParams();
  // Decide from the catalog itself so a missing loader result never breaks the page.
  const isDemo = PRODUCTS.some((p) => p.id === id);
  return isDemo ? <DemoProductPage id={id} /> : <LiveProductPage handle={id} />;
}
