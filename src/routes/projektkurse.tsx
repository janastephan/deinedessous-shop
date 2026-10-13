import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { PROJECT_MENU_CATEGORIES } from "@/data/navigation";
import { PROJECTS } from "@/data/projects";
import { PATTERN_LEVELS, filterCourseProjects } from "@/lib/pattern-filters";

export const Route = createFileRoute("/projektkurse")({
  validateSearch: (search: Record<string, unknown>): { kat?: string; level?: number } => ({
    ...(typeof search["kat"] === "string" ? { kat: search["kat"] } : {}),
    ...(typeof search["level"] === "number" ? { level: search["level"] }
      : typeof search["level"] === "string" && /^\d+$/.test(search["level"]) ? { level: Number(search["level"]) } : {}),
  }),
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Alle Projektkurse | Deine Dessous" },
      { name: "description", content: "Nähkurse zu jedem Projekt: Rose, Liv, Penelope, Franziska, Hannah und mehr – filterbar nach Kategorie und Nählevel." },
      { property: "og:title", content: "Alle Projektkurse – Deine Dessous" },
      { property: "og:description", content: "Zu jedem Schnitt der passende Nähkurs." },
    ],
  }),
  component: ProjectCourses,
});

function ProjectCourses() {
  const { kat, level } = Route.useSearch();
  const active = PROJECT_MENU_CATEGORIES.find((category) => category.type === kat);
  const projects = filterCourseProjects(PROJECTS, active?.type, level);
  const levelChip = (value?: number) => (
    <Link
      key={value ?? "alle-level"}
      to="/projektkurse"
      search={{ kat: active?.type, level: value }}
      className={cn("rounded-full border px-4 py-1.5 text-sm", (level ?? undefined) === value ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}
    >
      {value ? PATTERN_LEVELS.find((option) => Number(option.value) === value)?.label : "Alle Level"}
    </Link>
  );
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8">
      <p className="eyebrow">Wissenswelt</p>
      <h1 className="mt-2 text-6xl">Alle Projektkurse</h1>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link to="/projektkurse" search={{}} className={cn("rounded-full border px-4 py-1.5 text-sm", !active && !level ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>Alle</Link>
        {PROJECT_MENU_CATEGORIES.map((category) => <Link key={category.type} to="/projektkurse" search={{ kat: category.type, level }} className={cn("rounded-full border px-4 py-1.5 text-sm", active?.type === category.type ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>{category.label}</Link>)}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Nach Nählevel:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {levelChip()}
        {PATTERN_LEVELS.map((option) => levelChip(Number(option.value)))}
      </div>
      {projects.length === 0 ? (
        <p className="mt-10 text-muted-foreground">Für diese Auswahl sind noch keine Kurse hinterlegt.</p>
      ) : (
      {projects.length === 0 ? (
        <p className="mt-10 text-muted-foreground">Für diese Auswahl sind noch keine Kurse hinterlegt.</p>
      ) : (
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
      )}
    </section>
  );
}
