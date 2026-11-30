import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { WISSEN_CATEGORIES, filterArticles } from "@/data/wissen";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/wissenswelt")({
  validateSearch: zodValidator(z.object({ kat: z.string().optional() })),
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Wissenswelt – Dessous nähen lernen | Deine Dessous" },
      { name: "description", content: "Alle Beiträge zu Kursen, Passform, Verarbeitung und Materialwissen rund ums Dessous-Nähen." },
      { property: "og:title", content: "Wissenswelt – Deine Dessous" },
      { property: "og:description", content: "Anleitungen, Passform und Materialkunde fürs Dessous-Nähen." },
    ],
  }),
  component: WissenPage,
});

function WissenPage() {
  const { kat } = Route.useSearch();
  const active = WISSEN_CATEGORIES.find((c) => c === kat);
  const list = filterArticles(active);
  const chip = (on: boolean) => cn("rounded-full border px-4 py-1.5 text-sm", on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary");
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Wissenswelt</p>
      <h1 className="mt-2 text-6xl">Wissen, das dich ans Ziel bringt.</h1>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link to="/wissenswelt" search={{}} className={chip(!active)}>Alle</Link>
        {WISSEN_CATEGORIES.map((c) => (
          <Link key={c} to="/wissenswelt" search={{ kat: c }} className={chip(active === c)}>{c}</Link>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{list.length} Beiträge</p>
      {list.length === 0 ? (
        <p className="mt-6 rounded-lg bg-blush p-6">In dieser Kategorie folgen bald Beiträge.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x) => (
            <Link key={x.slug} to="/wissen/$slug" params={{ slug: x.slug }} className="overflow-hidden rounded-lg bg-blush transition hover:bg-blush/70">
              <img src={x.image} alt={x.imageAlt} width={1024} height={640} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <span className="block p-6">
                <span className="eyebrow block">{x.category}</span>
                <span className="mt-2 block font-display text-2xl">{x.title}</span>
                <span className="mt-3 block text-xs text-muted-foreground">{x.description ?? "Beitrag folgt"}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
