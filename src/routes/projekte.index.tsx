import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/shop/ProjectCard";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/types";

type Filter = "alle" | Project["type"];

const FILTERS: { id: Filter; label: string; single: string }[] = [
  { id: "alle", label: "Alle Projekte", single: "Projekt" },
  { id: "bh", label: "BH", single: "BH" },
  { id: "hoeschen", label: "Höschen", single: "Höschen" },
  { id: "set", label: "Sets", single: "Set" },
  { id: "body", label: "Body", single: "Body" },
  { id: "bikini", label: "Bikini", single: "Bikini" },
  { id: "badeanzug", label: "Badeanzug", single: "Badeanzug" },
];

const FALLBACK = { id: "alle", label: "Alle Projekte", single: "Projekt" } as const;

export const Route = createFileRoute("/projekte/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Alle Nähprojekte – Deine Dessous" },
      { name: "description", content: "Alle Dessous-Schnittmuster auf einen Blick: BHs und Höschen, die du mit den passenden Materialien selbst nähst." },
      { property: "og:title", content: "Alle Nähprojekte – Deine Dessous" },
      { property: "og:description", content: "BHs und Höschen zum Selbernähen – mit Schnittmuster und kompletter Materialauswahl." },
    ],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  const [filter, setFilter] = useState<Filter>("alle");
  const active = FILTERS.find((f) => f.id === filter) ?? FALLBACK;
  const list = filter === "alle" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="eyebrow">Nähprojekte</p>
      <h1 className="mt-2 text-6xl">Alle Projekte</h1>
      <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">Vom ersten Höschen bis zum Bügel-BH – such dir ein Schnittmuster aus, wir stellen dir alle Materialien zusammen.</p>

      <div className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 lg:flex-wrap" role="group" aria-label="Nach Projektart filtern">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm transition",
              filter === f.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40 hover:text-primary",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {list.length ? (
        <>
          <p className="mt-6 text-sm text-muted-foreground">
            {list.length} {list.length === 1 ? "Projekt" : "Projekte"}
            {filter !== "alle" && ` · ${active.label}`}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
            {list.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </>
      ) : (
        <div className="mt-8 rounded-lg bg-blush p-10 text-center">
          <p className="font-display text-3xl">Schnittmuster folgen bald.</p>
          <p className="mt-2 text-muted-foreground">Noch haben wir kein {active.single}-Schnittmuster. Bis dahin: Entdecke unsere BHs und Höschen.</p>
          <button onClick={() => setFilter("alle")} className="mt-4 text-primary underline-offset-4 hover:underline">Jetzt dein Projekt wählen →</button>
        </div>
      )}
    </section>
  );
}
