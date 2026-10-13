import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CATEGORIES, PRODUCTS, colorLabel } from "@/data/catalog";
import { MATERIAL_GROUPS, getMaterialGroup } from "@/data/material-groups";
import { formatPrice } from "@/lib/configurator";
import { ProductThumb, StockBadge, Swatch } from "@/components/shop/ProductThumb";

const GROUPS = MATERIAL_GROUPS;

export const Route = createFileRoute("/materialien/$group")({
  validateSearch: () => ({}),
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
  const g = getMaterialGroup(group);
  if (!g) return <GroupNotFound />;
  const items = PRODUCTS.filter((p) =>
    (g.categories.includes(p.category) || g.extraProducts?.includes(p.id)) && !g.excludeProducts?.includes(p.id),
  );
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="eyebrow"><Link to="/materialien" className="hover:text-primary">Materialien</Link> · {g.label}</p>
      <h1 className="mt-2 text-6xl">{g.label}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{g.intro}</p>
      <p className="mt-2 text-xs text-muted-foreground">Demo-Produkte: Preise und Bestände sind Beispiele.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.filter((c) => items.some((p) => p.category === c.id)).map((c) => (
          <Link key={c.id} to="/materialien" className="rounded-full border border-border bg-card px-4 py-2 text-sm hover:border-primary/40 hover:text-primary">{c.label}</Link>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <article key={p.id} className="overflow-hidden rounded-lg border border-border bg-card">
            <ProductThumb product={p} color={p.colors[0]} className="aspect-square w-full" />
            <div className="p-4">
              <p className="eyebrow">{CATEGORIES.find((c) => c.id === p.category)?.label}</p>
              <h3 className="mt-1 font-sans text-sm font-normal">{p.name}</h3>
              <div className="mt-2 flex flex-wrap gap-1">{p.colors.map((c) => <Swatch key={c} color={c} className="size-4" />)}</div>
              <p className="sr-only">{p.colors.map(colorLabel).join(", ")}</p>
              <div className="mt-2 flex justify-between"><span>{formatPrice(p.price)} <span className="text-xs text-muted-foreground">/ {p.unit}</span></span><StockBadge stock={p.stock} /></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
