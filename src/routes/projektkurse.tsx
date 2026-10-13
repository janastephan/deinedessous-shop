import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { PROJECT_MENU_CATEGORIES } from "@/data/navigation";
import { PROJECTS } from "@/data/projects";

export const Route = createFileRoute("/projektkurse")({
  validateSearch: (search: Record<string, unknown>): { kat?: string } => ({
    ...(typeof search["kat"] === "string" ? { kat: search["kat"] } : {}),
  }),
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Alle Projektkurse | Deine Dessous" },
      { name: "description", content: "Nähkurse zu jedem Projekt: Rose, Liv, Penelope, Franziska, Hannah und mehr." },
      { property: "og:title", content: "Alle Projektkurse – Deine Dessous" },
      { property: "og:description", content: "Zu jedem Schnitt der passende Nähkurs." },
    ],
  }),
  component: ProjectCourses,
});

function ProjectCourses() {
  const { kat } = Route.useSearch();
  const active = PROJECT_MENU_CATEGORIES.find((category) => category.type === kat);
  const projects = active ? PROJECTS.filter((project) => project.type === active.type) : PROJECTS;
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Wissenswelt</p>
      <h1 className="mt-2 text-6xl">Alle Projektkurse</h1>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link to="/projektkurse" search={{}} className={cn("rounded-full border px-4 py-1.5 text-sm", !active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>Alle</Link>
        {PROJECT_MENU_CATEGORIES.map((category) => <Link key={category.type} to="/projektkurse" search={{ kat: category.type }} className={cn("rounded-full border px-4 py-1.5 text-sm", active?.type === category.type ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>{category.label}</Link>)}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Link key={p.slug} to="/projekte/$slug" params={{ slug: p.slug }} className="overflow-hidden rounded-lg border border-border transition hover:border-primary">
            <img src={p.images[0]} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-5">
              <p className="font-display text-2xl">Kurs {p.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.courseProductId ? "Kostenlos zum Schnittmuster" : "Kurs folgt"}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
